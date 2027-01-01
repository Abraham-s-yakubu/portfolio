# Portfolio

The personal site of Abraham S. Yakubu. Drag a network cable into a port to bring a project up on the phone, then try a small piece of each project on the page.

## Projects shown

- [BreachCheck](https://github.com/Abraham-s-yakubu/breachcheck): see what part of a password hash leaves your device
- [LoanCheck](https://github.com/Abraham-s-yakubu/loancheck): audit a loan app's permissions
- [NetLab NG](https://github.com/Abraham-s-yakubu/NetLab-NG): slice a subnet
- [ScamBuster NG](https://github.com/Abraham-s-yakubu/scambuster-ng): scam or genuine?

## Extras

- `/#breachcheck`, `/#loancheck`, `/#netlab` and `/#scambuster` open with that project plugged in.
- The plug click is generated in the browser, and visitors can mute it.
- `public/og.jpg` is the link preview picture. Its address is set in `index.html`.

## Lab map and skills

Both live in `src/data/profile.js`. When a lab part is finished, set `built: true` on its node and add a `link` to the write-up. Give each skill only the apps or repositories that really use it.

## Edit it

- Name, contact links, skills and lab plans: [`src/data/profile.js`](src/data/profile.js). Email and LinkedIn buttons appear once filled in.
- Projects and live links: [`src/data/projects.js`](src/data/projects.js)
- Screenshots: `src/assets/` (600 × 1200 WebP), listed under `screens` in `src/data/projects.js`

## Run it

Node.js 22.

```bash
npm install
npm run dev
```

`npm test`, `npm run build`.

## Deploy to Cloudflare

In the dashboard: Workers & Pages → Create → import this repository.

| Setting | Value |
| --- | --- |
| Project name | `portfolio` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Each push to `main` then redeploys.

## Design rules

Flat colours, one per project. Anybody for headings, Hanken Grotesk for text, both self-hosted. Lucide icons, no emojis. Nothing smaller than 12px, tap targets 44px or more. Bottom bar on phones. Motion respects `prefers-reduced-motion`. The site makes no third-party requests.
