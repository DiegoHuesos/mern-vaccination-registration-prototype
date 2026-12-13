# MERN Vaccination Registration Prototype

A Spanish-language prototype of a vaccination registration flow. It presents three screens for entering an identifier, filling in personal details, and viewing a confirmation. Use fictional data for the demo.

## Demo

| Identifier | Personal details | Confirmation |
| --- | --- | --- |
| ![Form for entering a fictional CURP](docs/screenshots/identifier.png) | ![Form for entering fictional personal details](docs/screenshots/details.png) | ![Prototype confirmation screen](docs/screenshots/confirmation.png) |

## Run locally

Use Node.js 24 and npm. From the repository root, install the frontend dependencies and start Vite.

```powershell
npm ci --prefix client
npm start --prefix client
```

`npm ci` (“clean install”) is designed for automated environments such as continuous integration (CI), testing pipelines, and reproducible builds. It installs exactly the dependency versions listed in `package-lock.json` without modifying it. The `--prefix client` option runs the install for the frontend.

Open `http://127.0.0.1:5173` or the URL Vite prints. Enter a fictional identifier such as `DEMO00000000000000` and select **Confirmar CURP**. Use fictional personal details, such as `Demo Example` and `demo@example.test`, then select **Registrar**.

### Serve the production build with Express

Use a separate PowerShell terminal to build the client and serve `client/dist` through Express.

```powershell
npm ci
npm run build --prefix client
$env:NODE_ENV = 'production'
$env:PORT = '5000'
node server.js
```

Open `http://localhost:5000`. Both modes run on Node.js 24 with the default OpenSSL settings. The three-screen flow and a reload of the confirmation page were verified in Edge with fictional data in both modes.

## Project structure

- `client/` contains the React, React Router, and Bootstrap frontend, built with Vite. The three screens are in `client/src/components/`.
- `server.js` starts the Express server and serves the built frontend when `NODE_ENV=production`.
- `routes/`, `models/`, and `config/db.js` contain the backend routes, Mongoose models, and MongoDB connection code.

MERN stands for MongoDB, Express, React, and Node.js. The demo uses React for the forms. Vite serves them in development, and Express can serve the built files. The MongoDB connection and form submissions are disabled in the current code, so the demo runs without a database. The confirmation is a UI screen. The demo saves no registration and sends no confirmation email.
