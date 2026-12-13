# MERN Vaccination Registration Prototype

A Spanish-language prototype of a vaccination registration flow. It presents three screens for entering an identifier, filling in personal details, and viewing a confirmation. Use fictional data for the demo.

## Demo

| Identifier | Personal details | Confirmation |
| --- | --- | --- |
| ![Form for entering a fictional CURP](docs/screenshots/identifier.png) | ![Form for entering fictional personal details](docs/screenshots/details.png) | ![Prototype confirmation screen](docs/screenshots/confirmation.png) |

## Run locally

The demo was verified on Windows with Node.js 24.14 and npm 11.11. Install the dependencies from the repository root.

```powershell
npm ci
npm ci --prefix client
```

Build the React client. The project's Webpack version needs Node's legacy OpenSSL provider for this build on Node.js 24. The commands below apply it to the build process only.

```powershell
node --openssl-legacy-provider client/node_modules/react-scripts/bin/react-scripts.js build
$env:NODE_ENV = 'production'
$env:PORT = '5000'
node server.js
```

Open `http://localhost:5000`. Enter a fictional identifier such as `DEMO00000000000000` and select **Confirmar CURP**. Use fictional personal details, such as `Demo Example` and `demo@example.test`, then select **Registrar**.

## Project structure

- `client/` contains the React, React Router, and Bootstrap frontend. The three screens are in `client/src/components/`.
- `server.js` starts the Express server and serves the built frontend when `NODE_ENV=production`.
- `routes/`, `models/`, and `config/db.js` contain the backend routes, Mongoose models, and MongoDB connection code.

MERN stands for MongoDB, Express, React, and Node.js. This demo uses React for the forms and Express on Node.js to serve them. The MongoDB connection and form submissions are disabled in the current code, so the demo runs without a database. The confirmation is a UI screen. The demo saves no registration and sends no confirmation email.
