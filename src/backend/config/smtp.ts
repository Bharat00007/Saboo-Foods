import nodemailer, { Transporter } from 'nodemailer';

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  receiver: string;
}

export function getSmtpConfig(): SmtpConfig {
  return {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || 'admin@saboofoods.com',
    pass: process.env.SMTP_PASSWORD || '',
    receiver: process.env.CONTACT_RECEIVER || 'admin@saboofoods.com',
  };
}

export function createSmtpTransporter(config: SmtpConfig = getSmtpConfig()): Transporter {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}
