import { exec } from 'child_process';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');
const indexHtml = path.join(distDir, 'index.html');

let isBuilding = false;
if (!fs.existsSync(indexHtml)) {
  isBuilding = true;
  exec('npm run build', { cwd: __dirname }, (err) => {
    isBuilding = false;
    if (err) {
      console.error('Background build failed:', err);
    } else {
      console.log('Background build completed.');
    }
  });
}

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(distDir));

app.get('*', (_req, res) => {
  if (fs.existsSync(indexHtml)) {
    res.sendFile(indexHtml);
  } else if (isBuilding) {
    res.status(200).send('<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="3"><title>Loading...</title></head><body style="font-family:sans-serif;text-align:center;padding:40px">Building site, please wait a moment...</body></html>');
  } else {
    res.status(500).send('Build output not found.');
  }
});

app.listen(port, () => {
  console.log(`Server listening on ${port}`);
});
