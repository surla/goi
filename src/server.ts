import { buildApp } from './app.js';

const app = buildApp();
const port = Number(process.env.port ?? 3000);

await app.listen({ port, host: '0.0.0.0' });
