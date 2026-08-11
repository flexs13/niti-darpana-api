# Niti-Darpana — fixed full-stack deployment

## What was wrong
The frontend was hard-coded to:
`http://localhost:5000/api`

That only works on the computer running the Node server. A public Netlify website cannot reach your PC's localhost.

## What this package changes
- Frontend API URL is now `/api`.
- Netlify proxies `/api/*` to your deployed backend.
- The existing Express backend is ready to run on Render.
- Added `/api/health` for backend health checks.
- Removed the local `node_modules` folder from the deployment package.

## Deploy backend (free Render web service)
1. Put this project in a GitHub repository.
2. Open Render and create a **New → Web Service**.
3. Connect the GitHub repository.
4. Use:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
   - Plan: Free
5. Deploy it.
6. Render will give you a URL such as:
   `https://niti-darpana-api.onrender.com`
7. Test:
   `https://YOUR-RENDER-URL/api/health`
   It should return JSON showing `"status":"online"`.

## Connect it to Netlify
Open `netlify.toml` and replace:
`https://YOUR-BACKEND.onrender.com`
with your real Render URL.

Example:
`to = "https://niti-darpana-api.onrender.com/api/:splat"`

Then redeploy the frontend to Netlify.

After that, the browser will call:
`https://nitidarpana.dpdns.org/api/...`

Netlify will proxy those requests to Render, so the Render URL does not appear in the visitor's address bar.

## Local development
From this folder:
`npm install`
`npm start`

Then open:
`http://localhost:5000`

The same `/api` paths work locally and in production.
