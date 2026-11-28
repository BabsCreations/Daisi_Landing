# Daisi landing page (AI receptionist + automation)

Static landing page (`index.html`) plus one Vercel serverless function (`api/create-web-call.js`) that powers the live voice demo.

## 1. Prepare the demo agent in Retell
1. Create a demo agent (use the Bright Smile Dental prompt, fake data only).
2. Set a maximum call duration in the agent settings (3 minutes matches the page).
3. Copy your **API key** and the **agent ID**.
4. Set a spending limit or low credit balance on your Retell account, since anyone on the page can start a call.

## 2. Push to GitHub
```
git init
git add .
git commit -m "Daisi AI receptionist landing page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 3. Deploy on Vercel
1. Vercel → Add New → Project → import the repo. Framework preset: **Other** (no build command).
2. Settings → Environment Variables: add `RETELL_API_KEY` and `RETELL_AGENT_ID`.
3. Deploy, then open the site, allow the microphone, and press **Start web call**.

## 4. Before launch
- Replace the "daisi." wordmark and the hero call card with your logo and illustration.
- Check prices. The offer counts down to 18 Dec 2026, 23:59 (Lagos time, WAT); after that the page automatically shows regular prices. Change `END` in the script to move the date.
- Optional: pin the SDK version in `index.html` (search for `retell-client-js-sdk@3`) to the exact version you tested.
