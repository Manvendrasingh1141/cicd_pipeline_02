# TaskFlow client

## Deploy to Vercel

Create a Vercel project for this repository and set its **Root Directory** to
`client`. Vercel will use `vercel.json` to run `npm run build` and serve the
generated `dist` directory.

Set the `VITE_API_URL` environment variable in the Vercel project to the public
base URL of the deployed API (for example, `https://api.example.com`, without
`/api`). This value is embedded at build time. The API server must also allow
the Vercel deployment URL through its `CLIENT_URL` setting. Until the API is
deployed and configured, the client falls back to `http://localhost:5000` and
its task requests will not work for production users.
