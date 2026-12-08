import dotenv from 'dotenv';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { createApp } from './src/backend/app';
import { createSmtpTransporter, getSmtpConfig } from './src/backend/config/smtp';

dotenv.config({ path: path.resolve(process.cwd(), '.env'), override: true });

function sabooApiPlugin(): Plugin {
  return {
    name: 'saboo-api-middleware',
    configureServer(server) {
      const apiApp = createApp();
      const smtpConfig = getSmtpConfig();

      if (
        smtpConfig.pass &&
        smtpConfig.pass !== 'YOUR_GOOGLE_WORKSPACE_APP_PASSWORD'
      ) {
        createSmtpTransporter(smtpConfig)
          .verify()
          .then(() => {
            console.info(
              `[smtp] Verified connection to ${smtpConfig.host}:${smtpConfig.port} (STARTTLS=${!smtpConfig.secure}) as ${smtpConfig.user}`
            );
          })
          .catch((err: { code?: string; responseCode?: number; message?: string }) => {
            console.warn(
              '[smtp] Startup verification failed:',
              err.code || 'UNKNOWN',
              err.responseCode || '',
              err.message || err
            );
          });
      }

      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/api/')) {
          apiApp(req as never, res as never, next);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), sabooApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@assets': path.resolve(__dirname, 'assets'),
    },
  },
});
