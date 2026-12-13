# MERN Vaccination Registration Prototype

A Spanish-language prototype with three screens for entering a CURP, filling in personal details, and viewing a confirmation. Use fictional data. The demo runs without a database, saves no registrations, and sends no emails.

I developed this as a Spring 2021 course project for **ADSI (Análisis y Diseño de Sistemas de Información)** at **ITAM**, taught by **Professor Paulina Bustos Arellano**.

## Demo

### Web desktop

| Identifier | Personal details | Confirmation |
| --- | --- | --- |
| ![Form for entering a fictional CURP](docs/screenshots/identifier.png) | ![Form for entering fictional personal details](docs/screenshots/details.png) | ![Prototype confirmation screen](docs/screenshots/confirmation.png) |

### Web mobile

| Identifier | Personal details | Confirmation |
| --- | --- | --- |
| ![Mobile form for entering a fictional CURP](docs/screenshots/identifier-mobile.png) | ![Mobile form for entering fictional personal details](docs/screenshots/details-mobile.png) | ![Mobile prototype confirmation screen](docs/screenshots/confirmation-mobile.png) |

## Run locally

Use Node.js 24 and npm. Run the commands below from the repository root.

- Use `npm start --prefix client` to try the prototype or edit it locally. It starts Vite's development server and updates the page as you make changes.
- Use `npm run build --prefix client` to run `vite build`. Vite writes the production files to `client/dist` and exits. Start Express in production mode to serve those files. Express serves the build with Vite stopped.

Both commands use `--prefix client` to run scripts from `client/package.json`.

### Start the development server

Install the frontend dependencies and start Vite.

```powershell
npm ci --prefix client
npm start --prefix client
```

`npm ci` (“clean install”) is designed for automated environments such as continuous integration (CI), testing pipelines, and reproducible builds. It installs exactly the dependency versions listed in `package-lock.json` without modifying it. The `--prefix client` option runs the install for the frontend.

Open `http://127.0.0.1:5173` or the URL Vite prints. This mode only needs the frontend dependencies.

### Serve the production build with Express

To run this mode from a fresh checkout, install both sets of dependencies, build the client, and serve `client/dist` through Express.

```powershell
npm ci
npm ci --prefix client
npm run build --prefix client
$env:NODE_ENV = 'production'
$env:PORT = '5000'
node server.js
```

Open `http://localhost:5000`. Both modes work with the default OpenSSL settings on Node.js 24.

### Try the registration flow

1. Enter a fictional identifier such as `DEMO00000000000000` and select **Confirmar CURP**.
2. Fill in the details with fictional values, such as `Demo Example` and `demo@example.test`, then select **Registrar**.
3. Check that the confirmation screen appears.

All three screens and a reload of the confirmation page were verified in Edge in both modes.

## Project structure

- `client/` contains the React and React Router frontend, styled with Bootstrap and built with Vite. The three screens are in `client/src/components/`.
- `server.js` starts the Express server and serves the built frontend when `NODE_ENV=production`.
- `client/public/` contains the shared stylesheet and image assets.
- `docs/screenshots/` contains the demo screenshots.

MERN stands for MongoDB, Express, React, and Node.js. In the current prototype, React renders the forms, React Router handles navigation, Vite builds and serves the development frontend, and Express on Node.js serves the production build.

## What I learned

I used personas and scenarios to identify who would use the service and under what circumstances. I mapped the points where users interact with the service into a customer journey and storyboard, then wrote user stories to guide the prototype. The course emphasized interviews and usability testing with at least three participants per representative user group, followed by revising the stories and organizing them in a Scrum backlog. Looking back, I would break the backlog into smaller tasks, improve the estimates, and reserve more time for implementation.

## Future improvements

- Explore an in-page CURP lookup through an authorized source so users can stay in the registration flow. Use fictional data in the demo.
- Add a calendar that explains the vaccination phases and helps users understand where they are in the process.
- Add a chatbot for common questions and guidance through the registration steps.
- Test clearer service branding and neutral imagery on the home and registration screens with representative users.
