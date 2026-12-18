# Taniti Island • first Angular lesson

Open the folder containing package.json in VS Code. With Node 24.15+ on the 24.x line and npm installed, run these commands in the terminal.

    npm ci
    npm start

Open http://localhost:4200. Use Ctrl+C to stop the server. Run npm run build to check the production build.

## Follow the page from the browser into the code

1. Start in src/app/app.routes.ts. The empty path displays Welcome inside the router outlet in app.html.
2. Open src/app/welcome/welcome.html. Find the photo's [src], then find current in welcome.ts. The number is the position of a place in the array, starting at zero. Click the arrow and watch which photo appears.
3. Follow routerLink to Discover. Open src/app/discover/discover.html and find the @for block. Each result creates one card. The search and category controls update signals in discover.ts.
4. The six color variables live in src/styles.css. The layout of each screen lives in its own CSS file.

## Your first change

Copy your Giant-Banyan.jpg into public/images/banyan.jpg. Open src/app/places.ts. Add one entry with a name, category, photo path, alt text and description. Use the existing Rainforest category. Predict where it will appear before saving. Check the photo selector, Rainforest filter and search for banyan. You should see one matching card for that search.

## Scope and credits

This is an AI-assisted starter based on Kenneth's sketches, PowerPoint and palette. The three photos come from the supplied Tanna reference collection. Confirm photo permissions and add original source credits before public distribution. The place names and descriptions are demo content for fictional Taniti. The project uses Angular, Bootstrap utilities, Bootstrap Icons and DM Sans via Fontsource.

The map, directions, passport, saving and Essentials are future features. Only the categories with sample content are included. The detail dialog is a preview. This starter does not include an automated test suite.
