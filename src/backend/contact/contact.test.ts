import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import type { Transporter } from 'nodemailer';
import { createApp } from '../app.js';

interface SentMail {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

const LIVE_LAUNCH_CONFIG = {
  comingSoonEnabled: false,
  launchDateTime: null,
  timezone: 'Asia/Kolkata' as const,
};

function createMockTransporter(shouldFail = false): {
  transporter: Transporter;
  sent: SentMail[];
} {
  const sent: SentMail[] = [];
  const transporter = {
    sendMail: async (mail: SentMail) => {
      if (shouldFail) {
        throw new Error('EAUTH: Invalid login 535-5.7.8 Username and Password not accepted');
      }
      sent.push(mail);
      return { messageId: 'mock-message-id' };
    },
  } as unknown as Transporter;

  return { transporter, sent };
}

async function postContact(
  server: http.Server,
  payload: Record<string, unknown>,
  ip = '10.0.0.1'
): Promise<{ status: number; body: Record<string, unknown> }> {
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const url = `http://127.0.0.1:${address.port}/api/contact`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Forwarded-For': ip,
    },
    body: JSON.stringify(payload),
  });
  const body = (await res.json()) as Record<string, unknown>;
  return { status: res.status, body };
}

test('POST /api/contact sends valid enquiry with Reply-To and escaped HTML', async () => {
  const { transporter, sent } = createMockTransporter(false);
  const app = createApp({ transporter, launchConfig: LIVE_LAUNCH_CONFIG });
  const server = app.listen(0);

  try {
    const res = await postContact(server, {
      name: 'Aarav <Sharma>',
      phone: '+91 98765 43210',
      email: 'aarav@example.com',
      enquiryType: 'Dealership',
      message: 'Interested in dealership & stock <details>.',
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(sent.length, 1);

    const mail = sent[0];
    assert.equal(mail.to, 'admin@saboofoods.com');
    assert.ok(mail.from.includes('admin@saboofoods.com'));
    assert.equal(mail.replyTo, 'aarav@example.com');
    assert.equal(mail.subject, 'New Enquiry – Saboo Foods Website');
    assert.ok(mail.html.includes('Aarav &lt;Sharma&gt;'));
    assert.ok(mail.html.includes('+919876543210'));
    assert.ok(mail.html.includes('Dealership'));
    assert.ok(mail.html.includes('Interested in dealership &amp; stock &lt;details&gt;.'));
  } finally {
    server.close();
  }
});

test('POST /api/contact rejects invalid email, invalid phone, empty fields, and header injection', async () => {
  const { transporter, sent } = createMockTransporter(false);
  const app = createApp({ transporter, launchConfig: LIVE_LAUNCH_CONFIG });
  const server = app.listen(0);

  try {
    const invalidEmail = await postContact(
      server,
      {
        name: 'Priya',
        phone: '9876543210',
        email: 'not-an-email',
        enquiryType: 'Product Information',
        message: 'Hello there!',
      },
      '10.0.0.2'
    );
    assert.equal(invalidEmail.status, 400);

    const invalidPhone = await postContact(
      server,
      {
        name: 'Priya',
        phone: '1234567890',
        email: 'priya@example.com',
        enquiryType: 'Product Information',
        message: 'Hello there!',
      },
      '10.0.0.3'
    );
    assert.equal(invalidPhone.status, 400);

    const emptyFields = await postContact(
      server,
      {
        name: '',
        phone: '',
        email: '',
        enquiryType: '',
        message: '',
      },
      '10.0.0.4'
    );
    assert.equal(emptyFields.status, 400);

    const headerInjection = await postContact(
      server,
      {
        name: "Priya\r\nBcc: attacker@evil.com",
        phone: '9876543210',
        email: 'priya@example.com',
        enquiryType: 'Other',
        message: 'Testing injection',
      },
      '10.0.0.5'
    );
    assert.equal(headerInjection.status, 400);
    assert.equal(sent.length, 0);
  } finally {
    server.close();
  }
});

test('POST /api/contact silently drops honeypot spam and handles SMTP failure safely', async () => {
  const spamMock = createMockTransporter(false);
  const spamApp = createApp({
    transporter: spamMock.transporter,
    launchConfig: LIVE_LAUNCH_CONFIG,
  });
  const spamServer = spamApp.listen(0);

  try {
    const spamRes = await postContact(spamServer, {
      name: 'Bot',
      phone: '9876543210',
      email: 'bot@example.com',
      enquiryType: 'Other',
      message: 'Buy cheap links',
      companyFax: 'http://spam.example',
    });
    assert.equal(spamRes.status, 200);
    assert.equal(spamMock.sent.length, 0);
  } finally {
    spamServer.close();
  }

  const failMock = createMockTransporter(true);
  const failApp = createApp({
    transporter: failMock.transporter,
    launchConfig: LIVE_LAUNCH_CONFIG,
  });
  const failServer = failApp.listen(0);

  try {
    const failRes = await postContact(failServer, {
      name: 'Rahul',
      phone: '+919876543210',
      email: 'rahul@example.com',
      enquiryType: 'Retail Availability',
      message: 'Where can I buy in Pune?',
    });
    assert.equal(failRes.status, 502);
    assert.equal(failRes.body.success, false);
    assert.ok(!String(failRes.body.message).includes('EAUTH'));
  } finally {
    failServer.close();
  }
});

test('POST /api/contact enforces rate limiting after 5 requests from same IP', async () => {
  const { transporter } = createMockTransporter(false);
  const app = createApp({ transporter, launchConfig: LIVE_LAUNCH_CONFIG });
  const server = app.listen(0);

  try {
    const payload = {
      name: 'Neha',
      phone: '9876543210',
      email: 'neha@example.com',
      enquiryType: 'Distribution Enquiry',
      message: 'Distribution enquiry for Mumbai.',
    };

    for (let i = 0; i < 5; i += 1) {
      const r = await postContact(server, payload, '10.0.0.99');
      assert.equal(r.status, 200);
    }

    const sixth = await postContact(server, payload, '10.0.0.99');
    assert.equal(sixth.status, 429);
    assert.equal(sixth.body.success, false);
  } finally {
    server.close();
  }
});
