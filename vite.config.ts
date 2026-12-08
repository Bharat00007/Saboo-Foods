import dotenv from 'dotenv';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { createApp } from './src/backend/app';
import { createSmtpTransporter, getSmtpConfig } from './src/backend/config/smtp';
import { getRetryAfterSeconds } from './src/backend/launch/launchGate';
import { isSiteLive, launchConfig } from './src/config/launchConfig';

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

        const accept = req.headers.accept || '';
        const isPageRequest =
          req.method === 'GET' &&
          accept.includes('text/html') &&
          !req.url?.startsWith('/@') &&
          !req.url?.startsWith('/src/') &&
          !req.url?.startsWith('/node_modules/');

        if (isPageRequest && !isSiteLive(Date.now(), launchConfig)) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader(
            'Retry-After',
            String(getRetryAfterSeconds(Date.now(), launchConfig))
          );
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
