# Run Foodie AI locally from File Explorer

## Requirements

- Windows 10 or newer
- Node.js 18 or newer (install the LTS release from [nodejs.org](https://nodejs.org/))
- npm (included with Node.js)

## Start the website

1. In File Explorer, open the `Food-Ai` project folder.
2. Click the address bar, type `powershell`, and press Enter. This opens a terminal in the project folder.
3. Run `npm run install:all` the first time to install the client packages.
4. Run `npm run dev`.
5. Open the local address printed in the terminal (normally `http://localhost:5173`). Leave this terminal open while using the site; press Ctrl+C to stop it.

## Start the optional API server

The website currently gets nearby place data directly from OpenStreetMap in the browser, so the API server is not required for the normal local demo. To run the Express API too:

1. Open a second PowerShell window from the project folder (repeat step 2 above).
2. Run `npm install --prefix server` the first time.
3. Run `npm run dev --prefix server`.
4. Check `http://localhost:4000/health` in a browser; it should return a JSON status response.

The server's database-backed endpoints need PostgreSQL configuration as described in `docs/PROJECT_BIBLE_V2.md`. The local client does not currently call this API, so PostgreSQL is not needed to explore the website.

## Build the Vercel client

In the project root terminal, run `npm run build`. For Vercel, import this repository and set the project **Root Directory** to `client`; Vercel will use the Vite build and the `client/vercel.json` route fallback. The client can call public OpenStreetMap services without the Express API. If you later connect the API, deploy `server` as a separate Node service and configure its allowed web origins with `CORS_ORIGINS`.
