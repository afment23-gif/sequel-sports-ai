# SEQUEL SPORTS AI

Mobile-first sports research dashboard.

## Deploy with Cloudflare Pages
1. Open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `afment23-gif/sequel-sports-ai`.
3. Production branch: `main`; framework preset: **None**; build command: leave blank; output directory: `/`.
4. Deploy.
5. Open the Pages project → **Settings → Variables and Secrets**. Add a secret named `ODDS_API_KEY` with your The Odds API key, save, then redeploy.

The Pages Function at `/api/odds` reads the key server-side. Never place the key in browser code or GitHub.

## Model limitations
The independent player-prop baseline uses user-entered season/recent averages, standard deviation and context adjustments. The live odds proxy supports game moneyline, spreads and totals. PrizePicks player-prop lines, injuries, player stats, automated prop projections, trained calibration and backtesting are not connected. Do not treat game odds as PrizePicks props or model-generated picks.
