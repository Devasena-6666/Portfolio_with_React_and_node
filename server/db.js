import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dataDir = fileURLToPath(new URL('../data/', import.meta.url));
mkdirSync(dataDir, { recursive: true });
export const db = new DatabaseSync(fileURLToPath(new URL('../data/portfolio.sqlite', import.meta.url)));

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY,
    icon TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    technologies TEXT NOT NULL,
    link TEXT NOT NULL
  )
`);

const seed = [
  [1, 'fa-car-burst', 'Intelligent Vehicle Insurance Claim Recommendation and Cost Estimator',
    'An AI-powered application that detects vehicle damage, predicts repair costs, and recommends insurance claim approval using Machine Learning and Flask.',
    ['Python', 'Flask', 'Machine Learning', 'OpenCV', 'Scikit-learn', 'Pandas', 'NumPy', 'HTML', 'CSS'],
    'https://github.com/Devasena-6666/Intelligent-recommendation-system'],
  [2, 'fa-bus', 'Smart Bus Crowd Prediction System',
    'A computer vision based smart transportation system that predicts passenger crowd levels using AI while tracking buses in real time.',
    ['Python', 'YOLO', 'OpenCV', 'Flask', 'Machine Learning'],
    'https://github.com/Devasena-6666/Bus_Crowd_prediction'],
];
const insert = db.prepare('INSERT OR IGNORE INTO projects (id, icon, title, description, technologies, link) VALUES (?, ?, ?, ?, ?, ?)');
for (const [id, icon, title, description, technologies, link] of seed) {
  insert.run(id, icon, title, description, JSON.stringify(technologies), link);
}
