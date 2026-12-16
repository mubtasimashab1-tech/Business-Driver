# Business Driver (MERN: frontend + backend + database)

Everything is connected. Just start it and use it.

## How to start (easiest)
1. Install **Node.js LTS** once from https://nodejs.org (version 18 or newer).
2. Start the app:
   - **Windows:** double-click `START-WINDOWS.bat`
   - **Mac:** double-click `START-MAC.command`  (first time: right-click > Open)
   - **Linux:** run `./start.sh`
3. Your browser opens at **http://localhost:5173**. The first start installs packages and takes a few minutes. After that it starts in seconds.

Or from a terminal in this folder:
```bash
npm install     # first time only
npm run dev     # starts database + backend + frontend together
```

## Database: nothing to install
- If MongoDB is already running on your computer, it is used automatically.
- If not, the app **starts its own built-in MongoDB** and keeps your data in `database/data/` (it survives restarts). The very first run downloads it once, so you need internet that one time.
- To use MongoDB Atlas (cloud), put your connection string in `backend/.env` as `MONGO_URI=...`.
- To reset all data, stop the app and delete the `database/data` folder.

## Folders
- `frontend/` React + Vite (http://localhost:5173, forwards /api to the backend)
- `backend/` Express API (http://localhost:5000)
- `database/` Mongoose models + connection helper

## Single-port mode
`npm run build` then `npm run start -w backend` serves the website and API together at http://localhost:5000.

## API
`/api/products`, `/api/inventory`, `/api/sales`, `/api/expenses`, `/api/employee-expenses`, `/api/payments`, `/api/purchases`, `/api/reports/summary`, `/api/reports/daily?date=YYYY-MM-DD`, `/api/settings`, `/api/health`

## Troubleshooting
- **Port in use:** close other apps using 5000 or 5173, or change `PORT` in `backend/.env`.
- **Red "Cannot reach the server" message:** the backend is not running. Start with the launcher or `npm run dev`.
- **Install fails:** check internet, delete the `node_modules` folder, and start again.

Note: this app has no login. Keep it on your own computer/network unless you add authentication.

## Deploy to Vercel (frontend + API)

This repository includes a Vercel serverless entry point at `api/[...path].js` and a root `vercel.json`.

1. Push the project to GitHub **without any `.env` files or `node_modules` folders**.
2. Import the repository into Vercel. Keep the project Root Directory set to the repository root (the folder containing the root `package.json`).
3. In Vercel Project Settings → Environment Variables, add `MONGO_URI` with your MongoDB Atlas connection string. Do not use `localhost` or the built-in MongoDB for production; Vercel functions need a reachable cloud database.
4. In MongoDB Atlas, allow network access from Vercel (for a simple initial setup you can allow `0.0.0.0/0`, then tighten access if your hosting/network setup supports fixed egress).
5. Deploy. The build command is `npm run build` and the output directory is `frontend/dist` (both are also set in `vercel.json`).
6. Test `https://YOUR-VERCEL-DOMAIN/api/health` and then open the site.

The frontend uses relative `/api` requests, so it will call the serverless API on the same Vercel domain. The local development workflow remains `npm run dev`.
