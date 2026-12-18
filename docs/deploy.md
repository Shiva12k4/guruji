# Deploying on a server

Requirements: Node.js 20+ (LTS), npm.

1. Unzip the project and `cd` into it.
2. Create `.env.local` from `.env.example` and fill in the two values (needed for the Contact form -> Google Sheet).
   Without them the site works, but the contact form shows "Server abhi configure nahi hai".
3. `npm install`
4. `npm run build`
5. `npm start`  (serves on port 3000; use `npm start -- -p 8080` for another port)

Keep it running with a process manager, e.g. `npm i -g pm2 && pm2 start npm --name guruji -- start`,
and put Nginx (or similar) in front with HTTPS.

After changing `.env.local`, restart the app. Contact form setup details: `docs/google-sheet-setup.md`.
