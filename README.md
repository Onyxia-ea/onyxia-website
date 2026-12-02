# ONYXIA Website

Official public website for ONYXIA EA — a trading assistant for MetaTrader 5.

## Project structure

- \`index.html\` — responsive Persian/English landing page (hero, toolkit tabs with real screenshots, safety locks, integrations, install steps, manuals, FAQ)
- \`styles.css\` — layout, responsive styles and visual theme
- \`script.js\` — language switch, mobile navigation, toolkit tabs and the latest-release label (read from the public GitHub release; the page works without it)
- \`assets/onyxia-banner.png\` — official ONYXIA banner
- \`assets/gallery/\` — genuine ONYXIA product screenshots

## Local preview

Open \`index.html\` in a browser. No package installation or build step is required.

## Deploy with Cloudflare Pages

1. In Cloudflare, open **Workers & Pages** and select **Create application → Pages → Connect to Git**.
2. Authorize the GitHub account and select \`Onyxia-ea/onyxia-website\`.
3. Use these settings:
   - Production branch: \`main\`
   - Framework preset: \`None\`
   - Build command: leave empty
   - Build output directory: \`.\`
4. Save and deploy.

This is a static HTML/CSS/JavaScript site. It does not require a Node.js build, database, server-side runtime or environment variables.

Fonts (Sora, Vazirmatn) load from Google Fonts; system fonts are the fallback.

## Official ONYXIA links

- Website source: https://github.com/Onyxia-ea/onyxia-website
- Latest release: https://github.com/Onyxia-ea/onyxia-licenses/releases/latest
- User manuals (PDF/Word, EN + FA): https://github.com/Onyxia-ea/onyxia-licenses/tree/main/docs/manual
- Installation guide: https://github.com/Onyxia-ea/onyxia-licenses/blob/main/docs/INSTALLATION.md
- License bot: https://t.me/OnyxiaEA_Bot
- Support: https://t.me/OnyxiaEA_Support
- Telegram channel: https://t.me/onyxia_ea
- Instagram: https://www.instagram.com/onyxia_ea

## Safety and claims

ONYXIA is a trading and trade-management tool. It does not guarantee profits or eliminate market risk. Keep license files, Device IDs, API tokens and other secrets out of this public repository.
