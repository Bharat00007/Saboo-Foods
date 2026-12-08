# Task: Complete Project Restructuring – Integrate Everything Inside src/

I want to simplify the existing project architecture. Remove the separate root-level `server/` folder and integrate the server-side contact form functionality into the existing `src/` project structure.

## 1. Remove Separate Server Directory

Completely eliminate the root-level `server/` directory.

Do not maintain:
- Root-level `server/`
- Root-level `dist-server/`
- A separate backend project
- A separate contact form application
- Duplicate server configurations

Before removing anything, inspect all existing files and migrate any required functionality.

## 2. Target Project Structure

Organize the application approximately as follows:

```text
project/
├── assets/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── layouts/
│   ├── hooks/
│   ├── api/
│   ├── backend/
│   │   ├── contact/
│   │   ├── email/
│   │   └── config/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   └── main.tsx
├── dist/
├── node_modules/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── vite.config.ts
```

This is a suggested structure. Preserve existing components and directories wherever possible.

All server-only code must remain isolated inside `src/backend/` and must never be imported into browser-side React components or included in the frontend bundle.

## 3. Contact Form Backend Integration

Move the existing Nodemailer and contact API implementation into:

`src/backend/`

Use the existing Node.js, Express, TypeScript, and Nodemailer functionality.

Expose:

`POST /api/contact`

Use the existing Google Workspace SMTP configuration:

- SMTP: smtp.gmail.com
- Port: 587
- Sender: admin@saboofoods.com
- Recipient: admin@saboofoods.com
- Reply-To: Customer's submitted email.

Do not introduce any third-party email delivery services.

## 4. Single Development Command

I want only one development command:

`npm run dev`

This command must automatically start both the React + Vite frontend and the integrated Node.js backend.

Use the cleanest development orchestration possible, with Vite proxy configuration if the backend runs on a separate local port.

I must not need to execute another command or open another terminal manually.

Do not create another application or independent backend project.

## 5. Build and Deployment

- Keep the frontend build output inside `dist/`.
- Do not generate `dist-server/`.
- Do not create a separate server build directory.
- Keep server-only dependencies out of the browser bundle.
- Ensure the backend can be deployed in a Node.js-compatible environment.
- Preserve environment variable security.
- Keep `.env` excluded from Git.

Important: Do not assume Vite can execute Nodemailer directly in browser code. The SMTP functionality must execute in Node.js.

## 6. Package Configuration

Inspect the existing `package.json` and installed dependencies.

Modify scripts only as necessary.

The only development command I should need is:

`npm run dev`

Do not introduce unnecessary scripts, packages, or build systems.

## 7. Cleanup and Verification

After restructuring:

1. Remove the root-level `server/` directory after migrating its required code.
2. Remove obsolete `dist-server/` configuration and output.
3. Remove references to the old server directory.
4. Preserve all existing frontend functionality.
5. Verify the contact form still works.
6. Verify SMTP integration.
7. Verify TypeScript compilation.
8. Verify the frontend build.
9. Verify the browser bundle contains no SMTP credentials or Node-only modules.
10. Confirm that `npm run dev` starts the complete development environment.

## Final Requirements

I want:
- One React + TypeScript project.
- All application source code organized inside `src/`.
- No root-level `server/` directory.
- No `dist-server/`.
- No separate backend project.
- One `.env` file.
- One development command: `npm run dev`.

Do not rewrite the entire project. Inspect, migrate, restructure, and clean up the existing implementation while preserving the website's design and functionality.