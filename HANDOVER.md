# Handover: Hridayesh's Portfolio

Everything needed to pick up this project: what it is, where it lives, how to run, edit and ship it, and what's still open. For component-level detail see `README.md`.

_Last updated: 23 December 2026_

---

## 1. At a glance

| | |
| --- | --- |
| **Owner** | Hridayesh Neupane ("Softcore"), ridayesh02@gmail.com |
| **Live site** | https://hridayesh-ten.vercel.app |
| **YouTuber pitch page** | https://hridayesh-ten.vercel.app/youtube ("Long-form Video Editor & Motion Designer") |
| **Code** | GitHub `Ridayes/Portfolio`, branch `main` |
| **Local folder** | `~/Desktop/hridayesh/portfolio` |
| **Hosting** | Vercel, project `hridayesh` (team `hridayesh`). Every push to `main` deploys automatically. |
| **Design source** | Figma file "Lwin" (`uehFG14N8UXL2IEw2pnWNd`): desktop frame `1021:1922`, folder windows `1021:4635` |
| **Git author** | `Ridayes` <ridayesh02@gmail.com> |

A macOS-desktop-style portfolio. Folders open Finder windows of projects. Behance and X projects open in a new tab, and Vimeo projects play in a built-in video player.

**Stack:** Next.js 16 (App Router, Turbopack, `cacheComponents`), React 19, TypeScript and Tailwind CSS v4. There are no other runtime dependencies.

> Next 16 differs from older Next.js. Before changing framework code, read the docs in `node_modules/next/dist/docs/` (see `AGENTS.md`).

---

## 2. Run it locally

```bash
cd ~/Desktop/hridayesh/portfolio
npm install            # first time only
npm run dev            # http://localhost:3000  (or 3001 if 3000 is busy)
```

- **Admin panel:** go to `http://localhost:3000/admin`. It only exists in `npm run dev`, and the live site returns 404.
- **Stop the server:** press `Ctrl + C`.
- **Wrong fonts or stale styles:** run `rm -rf .next`, then `npm run dev` again.
- **`/admin` shows 404:** another project is probably using port 3000. Use the port Terminal prints.

---

## 3. The two versions of the site

Both pages share one codebase and one project list (`src/content/projects.json`).

| Page | Desktop folders | Finder sidebar |
| --- | --- | --- |
| `/` (main) | About me, Social media, Video Editing, Branding, Motion graphics, Illustration, YT intro edits | All six project folders |
| `/youtube` (pitch) | About me, **YT intro edits**, Video Editing, Motion graphics, **Others** | YT Intro Edits, Video Edits, Motion Graphics, Others |

- **Others** is a folder of folders that holds Branding, Social media and Illustration. It only appears on `/youtube`.
- **Layouts:** each page's folders and positions are defined in `layouts` in `src/content/site.ts`.
  - `main` uses each folder's own `x`/`y`.
  - `youtube` re-places folders with `placed(id, x, y)`.
  - Positions are Figma pixels on the 1512 × 982 frame.
- **Context:** `DesktopLayoutProvider` (`layout-context.tsx`) tells the desktop and Finder which layout they're in.
- **`/youtube` SEO:** its title and description are in `src/app/youtube/page.tsx`.

---

## 4. Adding or editing work

### Usual way: the admin panel

1. Run `npm run dev`, then open `/admin`.
2. Pick a folder tab and click **+ Add project**.
3. Enter a title, then a link:
   - **Vimeo link or embed code:** plays in the site's player. In Vimeo, the video's privacy must allow embedding on other sites.
   - **Behance or X post link:** opens in a new tab.
4. Set a thumbnail:
   - drop or upload an image, or
   - use **Use Vimeo thumbnail**, **Use Behance cover** or **Use X thumbnail**, or
   - leave it empty to show a folder icon.
5. Press **Save** or **⌘S**. This writes `src/content/projects.json` and saves images to `public/projects/`.
6. Commit and push (see §5).

### Data shape (`src/content/projects.json`)

```jsonc
{
  "video-editing": [
    {
      "id": "recent-practice-edits",
      "title": "Recent practice edits",
      "thumbnail": "/projects/xyz.jpg",   // or a pbs.twimg.com video thumb, or null for a folder icon
      "behance": "https://x.com/…/status/…", // Behance OR X link; opens in a new tab
      "vimeo": ""                          // Vimeo link/embed; if set, it plays in the site instead
    }
  ]
}
```

- **Folder keys:** `video-editing`, `yt-intros`, `branding`, `motion-graphics`, `social-media`, `illustration` (`PROJECT_FOLDERS` in `src/content/projects.ts`).
- **`vimeo` wins over `behance`:** if both are set, clicking plays the video.
- **X thumbnails:** loaded from `pbs.twimg.com`. Only video thumbs in the `?format=jpg&name=medium` form are allowed (see `images.remotePatterns` in `next.config.ts`). Vercel serves resized, cached copies.
- **Unused thumbnails:** when you save in the admin panel, images in `public/projects/` that no project uses are deleted automatically.

### Adding a new folder

1. Add an entry to `folders` in `src/content/site.ts`, with `kind: "finder"`, `id`, `label`, `sidebarLabel`, `x` and `y`.
2. Add the id to `sidebarOrder`.
3. Add the id to `PROJECT_FOLDERS` in `src/content/projects.ts`.
4. Add `"<id>": []` to `projects.json`.
5. To show it on `/youtube`, add it to `layouts.youtube` too.

### Other text

- **Name, links, About me text, dock apps and SEO title or description:** `src/content/site.ts`.
- **Hero "welcome to my portfolio":** `src/components/desktop/hero.tsx`.

---

## 5. Shipping changes (commit and deploy)

```bash
cd ~/Desktop/hridayesh/portfolio
git add -A
git commit -m "Describe the change"
git push origin main
```

Vercel builds and deploys in about a minute, and you can watch it in the Vercel dashboard.

**If a deploy breaks the site,** go to Vercel → project `hridayesh` → Deployments, find the last good deployment, and choose **Promote to Production** (instant rollback).

**Keeping the Desktop folder in sync.** Some commits were made from Claude's own copy of the repo, so the Desktop folder's git history can fall behind GitHub while the files match. Before committing from the Desktop, run this (it doesn't change any files):

```bash
git fetch origin && git reset origin/main
```

---

## 6. How it's built (key files)

| Path | Role |
| --- | --- |
| `src/components/desktop/portfolio-page.tsx` | The whole page (menu bar, hero, desktop, windows, dock, JSON-LD, hidden SEO project list). Used by `/` and `/youtube`. |
| `src/content/site.ts` | Site config, folders, positions, `layouts`, dock apps |
| `src/content/projects.ts` | Project types and link helpers: `vimeoEmbedUrl`, `isBehanceUrl`, `isXPostUrl`, `linkLabel` |
| `src/components/desktop/finder-window.tsx` | Finder window: sidebar, history, search, sub-folders ("Others"), project tiles |
| `src/components/desktop/quick-look.tsx` | Vimeo player, with Apple-style full screen (F key, double-click the title bar) |
| `src/components/desktop/window-manager.tsx` / `mac-window.tsx` / `window-layer.tsx` | Window state and the open, minimise and zoom animations |
| `src/components/desktop/dock.tsx` | Dock with spring magnification |
| `src/components/desktop/hero.tsx` + `globals.css` | "portfolio" letter-hover effect |
| `src/app/admin/`, `src/app/api/admin/*`, `src/lib/admin-store.ts` | Local-only admin panel and its file-writing API |
| `src/app/layout.tsx`, `opengraph-image.tsx`, `icon.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `src/lib/structured-data.ts` | SEO |

**Things to know when editing:**

- **Scaling:** on wide landscape screens (`desk:` variant) everything is positioned in Figma pixels through `--u` (1 design px). Phones get a stacked layout and a folder grid.
- **Project links:** they are real `<a target="_blank">` links, not `window.open`, so popup blockers and in-app browsers (Instagram, Messenger) don't block them.
- **Stacking order:** desktop folders sit above the hero text (`z-[11]`) and below windows (`z-[15]`), so the big "portfolio" word never blocks clicks.
- **React Compiler:** it's on, so don't add manual `useMemo`/`useCallback`, because lint flags them.
- **Prettier:** there's no config. Don't run it on existing files, or it reformats them wholesale.

---

## 7. Open items

- [ ] **X videos:** the YT intro edits are X posts (Peachie tech before and after, Eddiedl intro re-edit, Recent practice edits). They open on X. To play them on-site, upload them to Vimeo and add the links in `/admin`.
- [ ] **Google Search Console:** add the site, put the HTML-tag code in a `GOOGLE_SITE_VERIFICATION` env var in Vercel, redeploy, then submit `/sitemap.xml`.
- [ ] **Custom domain (optional):** add it in Vercel, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
- [ ] **Vimeo embeds:** if a video won't play, check its embed or privacy settings in Vimeo.
- [ ] **Fonts:** the design uses ITC Garamond and Avenir (commercial). Instrument Serif and Nunito Sans stand in for them. With a webfont licence, swap the fonts as described in `README.md` → Fonts.

---

## 8. Accounts and access

- **GitHub:** `Ridayes`. Push access is needed to deploy.
- **Vercel:** account `ridayesh02-8412`, project `hridayesh`, connected to the GitHub repo.
- **Figma:** file "Lwin". Never paste access tokens into chats or commit them.
- **Secrets:** none are stored in the repo. Env vars, if used, live in Vercel → Settings → Environment Variables.
