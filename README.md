# Portfolio

React and Vite frontend with an Express API and a local SQLite database.

## Requirements

Node.js 22.13 or newer (Node 24 recommended) and npm. The backend uses the built-in node:sqlite module.

## Development

1. Run `npm install`.
2. Run `npm run dev`.
3. Open the Vite URL printed in the terminal. The API runs at http://localhost:3001/api/projects and Vite proxies /api requests to it.

The database is created at data/portfolio.sqlite on first startup. Two projects from the original portfolio are seeded in server/db.js. Existing rows are retained on restart. Project technologies are stored as JSON arrays.

## Production

Run `npm run build`, then `npm start`. Open http://localhost:3001. Set PORT to change the server port.

## Editing projects

Edit the seed data in server/db.js before the database is first created, or update rows in the SQLite database directly. The API returns the stored projects in ID order.