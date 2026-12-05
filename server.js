import { execSync } from 'child_process';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');
const indexHtml = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtml)) {
  execSync('npm run build', { cwd: __dirname, stdio: 'inherit' });
}

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.static(distDir));

app.get('*', (_req, res) => {
  res.sendFile(indexHtml);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
