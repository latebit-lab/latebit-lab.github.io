# latebitlab.com

Portfolio of latebit.lab: SkateSense, IMPO and the IMPO Tracker. Built with [Astro](https://astro.build),
deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/
```

## Everyday changes

| What | Where |
|---|---|
| New update (devlog post) | add `src/content/log/YYYY-MM-DD-title.md` (copy an existing one) |
| Embed a reel in a post | `youtube: VIDEO_ID` in the post's front matter |
| Change a project status | `status` in `src/data/projects.ts` (`done`, `in-progress`, `next`, `planned`) |
| Roadmap steps | `ROADMAP` in `src/data/projects.ts` |
| Links, contact email | `src/data/site.ts` |
| Images, GIFs | `public/media/`, then use `/media/file.jpg` |
| Draft post | `draft: true` in front matter |

## Domain

`public/CNAME` holds `latebitlab.com`. DNS: four `A` records for `@`
(185.199.108.153, .109.153, .110.153, .111.153), four `AAAA` records
(2606:50c0:8000::153 … 2606:50c0:8003::153) and `CNAME www → latebit-lab.github.io`.
