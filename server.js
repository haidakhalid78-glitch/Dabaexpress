import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT || 3000);
const root = path.dirname(fileURLToPath(import.meta.url));

app.disable('x-powered-by');
app.get('/healthz', (_req, res) => res.json({ status: 'ok' }));
app.get(['/', '/index.html'], (_req, res) => res.sendFile(path.join(root, 'index.html')));
app.get(['/payment.html', '/business.html', '/autonomous.html'], (req, res) => {
  res.sendFile(path.join(root, path.basename(req.path)));
});
app.listen(port, () => console.log(`DabaExpress running on port ${port}`));
