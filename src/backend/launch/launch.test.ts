import assert from 'node:assert/strict';
import test from 'node:test';
import type { Transporter } from 'nodemailer';
import {
  getCountdownParts,
  isSiteLive,
  LaunchConfig,
  parseLaunchTimestamp,
} from '../../config/launchConfig.js';
import { createApp } from '../app.js';

function createMockTransporter(): Transporter {
  return {
    sendMail: async () => ({ messageId: 'mock-launch-id' }),
  } as unknown as Transporter;
}

test('Unconfigured launchDateTime keeps site in Coming Soon mode', () => {
  const cfg: LaunchConfig = {
    comingSoonEnabled: true,
    launchDateTime: null,
    timezone: 'Asia/Kolkata',
  };
  assert.equal(parseLaunchTimestamp(cfg), null);
  assert.equal(isSiteLive(Date.now(), cfg), false);
});

test('Countdown and IST parsing compute exact remaining units and transition at target', () => {
  const cfg: LaunchConfig = {
    comingSoonEnabled: true,
    launchDateTime: '2026-12-25T10:00:00+05:30',
    timezone: 'Asia/Kolkata',
  };
  const targetMs = parseLaunchTimestamp(cfg);
  assert.ok(targetMs !== null);

  // 1 day, 2 hours, 3 minutes, 4 seconds before launch
  const beforeMs = targetMs - ((1 * 86400 + 2 * 3600 + 3 * 60 + 4) * 1000);
  assert.equal(isSiteLive(beforeMs, cfg), false);

  const parts = getCountdownParts(targetMs, beforeMs);
  assert.equal(parts.days, 1);
  assert.equal(parts.hours, 2);
  assert.equal(parts.minutes, 3);
  assert.equal(parts.seconds, 4);

  // At exact launch timestamp -> transitions to LIVE
  assert.equal(isSiteLive(targetMs, cfg), true);
  assert.equal(isSiteLive(targetMs + 5000, cfg), true);
});

test('Server blocks all routes with 503 + noindex in Coming Soon mode and unlocks when LIVE', async () => {
  let fakeNow = Date.parse('2026-12-10T10:00:00+05:30');
  const futureConfig: LaunchConfig = {
    comingSoonEnabled: true,
    launchDateTime: '2026-12-20T10:00:00+05:30',
    timezone: 'Asia/Kolkata',
  };

  const app = createApp({
    transporter: createMockTransporter(),
    launchConfig: futureConfig,
    now: () => fakeNow,
  });
  const server = app.listen(0);

  try {
    const address = server.address();
    assert.ok(address && typeof address === 'object');
    const base = `http://127.0.0.1:${address.port}`;

    // 1. Launch status reports not live
    const statusBefore = await fetch(`${base}/api/launch-status`);
    assert.equal(statusBefore.status, 200);
    const statusJson = (await statusBefore.json()) as { isLive: boolean };
    assert.equal(statusJson.isLive, false);

    // 2. All public routes return 503 with Retry-After and noindex
    for (const route of ['/', '/products', '/our-story', '/contact', '/old-bookmark']) {
      const res = await fetch(`${base}${route}`);
      assert.equal(res.status, 503, `Expected 503 for ${route}`);
      assert.ok(res.headers.get('retry-after'), `Expected Retry-After for ${route}`);
      assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
      const html = await res.text();
      assert.ok(html.includes('<title>Saboo Foods — Coming Soon</title>'));
      assert.ok(html.includes('noindex, nofollow'));
    }

    // 3. Contact endpoint is also gated with 503 before launch
    const contactBefore = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bharat Taklikar',
        phone: '+919604766843',
        email: 'taklikarbharat8@gmail.com',
        enquiryType: 'Product Information',
        message: 'Test enquiry for Saboo Foods.',
      }),
    });
    assert.equal(contactBefore.status, 503);

    // 4. Advance clock past launch timestamp -> automatic LIVE transition
    fakeNow = Date.parse('2026-12-20T10:00:01+05:30');

    const statusAfter = await fetch(`${base}/api/launch-status`);
    const statusAfterJson = (await statusAfter.json()) as { isLive: boolean };
    assert.equal(statusAfterJson.isLive, true);

    const homeAfter = await fetch(`${base}/`);
    assert.equal(homeAfter.status, 200);
    assert.equal(homeAfter.headers.get('x-robots-tag'), null);

    const contactAfter = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bharat Taklikar',
        phone: '+919604766843',
        email: 'taklikarbharat8@gmail.com',
        enquiryType: 'Product Information',
        message: 'Test enquiry for Saboo Foods.',
      }),
    });
    assert.equal(contactAfter.status, 200);
    const contactAfterJson = (await contactAfter.json()) as { success: boolean };
    assert.equal(contactAfterJson.success, true);
  } finally {
    server.close();
  }
});
