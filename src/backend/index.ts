import dotenv from 'dotenv';
import path from 'node:path';
import { createApp } from './app.js';

dotenv.config({ path: path.resolve(process.cwd(), '.env'), override: true });

const PORT = Number(process.env.PORT || 3001);
const app = createApp();

app.listen(PORT, () => {
  console.log(`Saboo Foods server listening on http://localhost:${PORT}`);
});
