import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db } from './db.js';

const app = express();
const selectProjects = db.prepare('SELECT id, icon, title, description, technologies, link FROM projects ORDER BY id');

app.get('/api/projects', (_req, res, next) => {
  try {
    res.json(selectProjects.all().map(project => ({
      ...project,
      technologies: JSON.parse(project.technologies),
    })));
  } catch (error) {
    next(error);
  }
});

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
if (existsSync(dist)) app.use(express.static(dist));

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: 'Could not load projects.' });
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`));
