import express, { Express, Request, Response } from 'express';
import type { Transporter } from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import {
  isSiteLive,
  launchConfig as defaultLaunchConfig,
  LaunchConfig,
} from '../config/launchConfig.js';
import { createSmtpTransporter, getSmtpConfig } from './config/smtp.js';
import { createRateLimiter } from './contact/rateLimiter.js';
import { validateContactPayload } from './contact/validation.js';
import { buildEnquiryEmail } from './email/emailTemplate.js';
import {
  applyComingSoonSeoHtml,
  getLaunchStatus,
  getRetryAfterSeconds,
} from './launch/launchGate.js';

export interface AppDependencies {
  transporter?: Transporter;
  launchConfig?: LaunchConfig;
  now?: () => number;
}

export function createApp(deps?: AppDependencies): Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  const effectiveLaunchConfig = deps?.launchConfig ?? defaultLaunchConfig;
  const getNow = deps?.now ?? (() => Date.now());

  const contactRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/launch-status', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(getLaunchStatus(getNow(), effectiveLaunchConfig));
  });

  app.post('/api/contact', contactRateLimiter, async (req: Request, res: Response) => {
    const nowMs = getNow();
    if (!isSiteLive(nowMs, effectiveLaunchConfig)) {
      res.setHeader(
        'Retry-After',
        String(getRetryAfterSeconds(nowMs, effectiveLaunchConfig))
      );
      res.status(503).json({
        success: false,
        message: 'Website is currently in Coming Soon mode.',
      });
      return;
    }

    console.info('[contact] POST /api/contact received');
    const validation = validateContactPayload(req.body);

    if (validation.isSpam) {
      console.info('[contact] Honeypot triggered; ignoring spam submission');
      res.status(200).json({
        success: true,
        message: 'Thank you for your enquiry.',
      });
      return;
    }

    if (!validation.valid || !validation.data) {
      console.warn(
        '[contact] Validation failed for fields:',
        Object.keys(validation.errors ?? {}).join(', ')
      );
      res.status(400).json({
        success: false,
        message: 'Please check the highlighted fields and try again.',
        errors: validation.errors,
      });
      return;
    }

    console.info('[contact] Validation passed for enquiryType:', validation.data.enquiryType);

    const smtpConfig = getSmtpConfig();

    if (
      !deps?.transporter &&
      (!smtpConfig.pass || smtpConfig.pass === 'YOUR_GOOGLE_WORKSPACE_APP_PASSWORD')
    ) {
      console.error('[contact] SMTP_PASSWORD is not configured in environment variables.');
      res.status(503).json({
        success: false,
        message:
          'Email service is temporarily unavailable. Please write to info@saboofoods.com.',
      });
      return;
    }

    const transporter = deps?.transporter ?? createSmtpTransporter(smtpConfig);
    const { subject, text, html } = buildEnquiryEmail(validation.data);

    try {
      if (!deps?.transporter) {
        await transporter.verify();
        console.info('[contact] SMTP connection verified');
      }

      const info = await transporter.sendMail({
        from: `"Saboo Foods Website" <${smtpConfig.user}>`,
        to: smtpConfig.receiver,
        replyTo: validation.data.email,
        subject,
        text,
        html,
      });

      console.info('[contact] Email delivered successfully. messageId:', info?.messageId || 'ok');

      res.status(200).json({
        success: true,
        message: 'Thank you! Your enquiry has been sent successfully.',
      });
    } catch (err) {
      const smtpErr = err as { code?: string; responseCode?: number; message?: string };
      console.error(
        '[contact] SMTP delivery failed:',
        smtpErr.code || 'UNKNOWN',
        smtpErr.responseCode || '',
        smtpErr.message || err
      );
      res.status(502).json({
        success: false,
        message:
          'We could not send your enquiry right now. Please try again later or email info@saboofoods.com.',
      });
    }
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    const indexHtmlPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));

    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }

      const nowMs = getNow();
      const rawHtml = fs.readFileSync(indexHtmlPath, 'utf8');

      if (!isSiteLive(nowMs, effectiveLaunchConfig)) {
        res.status(503);
        res.setHeader(
          'Retry-After',
          String(getRetryAfterSeconds(nowMs, effectiveLaunchConfig))
        );
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        res.setHeader('Cache-Control', 'no-store');
        res.type('html').send(applyComingSoonSeoHtml(rawHtml));
        return;
      }

      res.type('html').send(rawHtml);
    });
  }

  return app;
}
