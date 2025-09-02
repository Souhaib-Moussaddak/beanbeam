import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export function runSeed(_req, res) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const seedPath = path.join(__dirname, '../seed/seed.js');
  execFile(process.execPath, [seedPath], { cwd: path.join(__dirname, '../../') }, (err, stdout, stderr) => {
    if (err) return res.status(500).json({ error: 'SeedFailed', details: String(stderr || err) });
    res.type('text/plain').send(stdout || 'Seed executed');
  });
}
