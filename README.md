# 18HRSHIFT

The site of 18HRSHIFT, a game studio of three long-time friends and lifelong gamers: John Byrnes, Joe Lancellotti and Maxwell Krahn (Max). Games come first, then the platforms, side projects, an interactive Three.js lab and the systems John and Joe run. Nothing is for sale; collaborators are welcome.

Working in this repo with a coding agent? `AGENTS.md` holds the project rules and the shared working standards. Every agent should read it first (`CLAUDE.md` just points Claude Code there).

## Run locally

```bash
npm ci
npm run dev -- --port 3318
```

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 and Three.js. Every page is statically rendered; the lab scene loads in the browser. No application credentials or paid API calls are needed.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero, the tag ticker, the whole team side by side (initials, not P1/P2; a member with no avatar yet shows their initials in the portrait and links to the team page) with John and Joe's origin story, its photo and player stats, featured work (one game spotlit wide on top with its trailer and play link, then the cards, games first, each tagged with whose it is), the games strip, a lab teaser and "Build with us" contact |
| `/games` | Every game as a cartridge card: genre, its leads, a labeled image (gameplay capture, in-engine capture or concept art; a title screen marked "No captures yet" when there's no approved image), an honest one-line description, status and a play link (or, for a game with no public build yet, what's coming instead, like "No public build yet"). A game can fold a few lines on how it plays into its card, and a game with a trailer plays it on the card's screen |
| `/lab` | The Three.js lab (liquid chrome, particle field, terrain) with its controls, then the systems case studies (Bedrock SQL, OpenWrt network, home lab) in native dialogs |
| `/side-quests` | Side quests (the idea pile in code): half-built games, shelved apps and napkin sketches as index cards, one list per person, with a legend for how far each one got |
| `/blog` | Not in this app: proxied to the separate blog app (repo `18hrshift/18hrshift-blog`, Vercel project `18hrshift-blog`) by the rewrite in `next.config.ts`, with Vercel's rewrite caching off so the blog's own cache is the only one. `blog.18hrshift.com` redirects here. Origins and paths live in `config/blog-zone.ts` and `config/origin.ts`. The nav and footer link to it with a plain `<a>` (`components/layout/SiteLink.tsx`, using `isOtherZone` in `lib/zones.ts`), because Next's `<Link>` would prefetch and soft-navigate, which can't cross zones |
| `/team` | Everyone on the team: initials, name, title and what they cover, with a link to their profile page when they have one. No photos or avatars |
| `/john`, `/joe` | Player profiles from one template (`components/people/ProfilePage.tsx`): avatar, photo when there is one, bio, stats, links, then the sections listed for that person, ending with their side quests |

Each route has its own title, description, canonical URL and generated share image (`opengraph-image.tsx` in its folder, drawn by `lib/og.tsx`). `app/sitemap.ts` and `app/robots.ts` cover the routes. JSON-LD (`lib/structured-data.ts`) puts an Organization with the stable `@id` `https://18hrshift.com/#org` on `/`, with John and Joe as `founder` and all three as `member`, each a Person with a `jobTitle`; and a ProfilePage plus Person (`worksFor` the organization) on each profile. Max has no profile page yet, so his Person node's `@id` is his team page entry (`/team#max`) and it has no url, image or `sameAs`.

## Content lives in config

Components read these files; no copy, link or path is typed anywhere else.

- `config/site.ts`: identity, navigation (the player links come from `config/people.ts`), contact, and the copy for every page: home sections, the featured spotlight (`home.featured.spotlight`: a game id from `config/games.ts`, a flag and a line; the rest comes from the game) and featured items, the games page, the team page, the lab page, project labels and the profile page sections for each person.
- `config/people.ts`: the team (Joe's surname is Lancellotti, with a c). The only place their full names are typed: `config/site.ts` reads them from here for every description and credit. Every team member (`TeamMember`, in `teamOrder`) has a name, initials, a title, a line on what they cover, a founder flag and an accent. Players (`Person`, in `playerOrder`: John and Joe) also have a profile page, card line, avatar, optional photo, bio sections, pull quote, links (also their JSON-LD `sameAs`), `knowsAbout` and player stats. Max is a team member with no profile page, avatar or photo yet. A stat is one answer or a short list (shown comma-separated under the plural label). Only stats with a value render, and the block disappears when none do. To swap an avatar, change its `avatar.src`; the art and its generators are in `assets/avatars/` on `main`.
- `config/games.ts`: every game with its leads (`owners`; the co-op fishing game has two, and it shows under both on their profiles), genre, honest line, status, accent and optional image, plus either a `url` to play it or `comingSoon` (the text shown in the play slot until there's a public build; the type allows exactly one). A `url` can take a `playLabel` for the link when plain "Play" undersells it (Sunken Assets: "Play the free demo", linking to its itch.io page). Optional `about` lines fold into the card under "How it plays". An optional `trailer` (`youtubeId`, `title`, `length`) puts a play button on the card's screen: the capture until pressed, then the youtube-nocookie.com player in place (`components/games/TrailerScreen.tsx`, addresses from `lib/youtube.ts`). Nothing loads from YouTube until then, and without JavaScript the button is a link to the video. Copy and status come from each game's own README and status docs. Each image has a `kind` (`imageLabels`: gameplay capture, in-engine capture or concept art) that labels its screen and starts its alt text; a game with no approved image has none and shows its name as a title screen. The file is loaded straight into Node by the capture script, so it may only use type imports.
- `config/projects.ts`: everything that isn't a game. Platforms, the podcast, ideas, Joe's projects and the systems. Systems (`kind: 'System'`) appear on both `/lab` and John's profile from the same entries. Projects with a live site carry a `capture`.
- `config/lab.ts`: the three experiments, their defaults and the lab's labels.
- `config/ideas.ts`: the idea pile, called Side quests on the site (`ideasPage` in `config/site.ts` holds the name and path). Each idea has an owner, a kind, a stage (`Napkin`, `Prototype`, `Playable`, `Working`, `Shelved`, explained by `ideaStages`) and a pitch that describes what actually got built. A link only for a public page. `/side-quests` shows every pile; a profile shows its owner's pile through a `kind: 'ideas'` section in `config/site.ts`, after any `lead` projects (Embersave on John's).

Status labels must stay honest: prototypes stay prototypes, and projects without a public site have no link. Don't publish private endpoints, account details, credentials, network topology or unsupported outcome or scale claims. No em dashes in copy; `tests/layout.spec.ts` checks every page.

## Code layout

- `app/`: routes, metadata, share images, sitemap, robots, 404. `app/globals.css` holds the color tokens and shared layout.
- `components/home/`: the home sections. `components/people/`: player card, stats, the team card and the profile template. `components/games/`: cartridge, mini cartridge, the game screen (labeled image or title screen) and the trailer screen. `components/projects/`: artwork, details, dialog, inline feature and the systems list. `components/lab/`: the lab workbench and Three.js scene. `components/ui/primitives.tsx`: shared tags, headings, links, the equalizer motif and the JSON-LD script. `components/brand/Lettermark.tsx`: the 18hr lettermark, its silhouette (the outline's outer contour, derived in code) and the hero sticker drawn from both.
- `lib/`: metadata, structured data, share images and small config readers.
- `styles/`: `home.css`, `people.css`, `games.css`, `projects.css` and `lab.css`.

## Images

- `public/games/`: one image per game, named for its id (1440x900 WebP). Live games are captured with Playwright by `npm run capture:sites`; a game whose link isn't its own playable site (no public build yet, or a store page) is marked `image.fromTooling` and skipped there, and its image comes from the game's own project, cropped and scaled by hand. Sunken Assets' is a Collins Avenue frame from its `captures/`, HUD bar cropped off; its link is the itch.io page. The co-op fishing game's is a staged in-engine capture of the crew (cropped to 16:10, so the two outer crew members are cut off), AUTOTURRET's is round 1 concept art, and Drunk at Work's is seven of its character concepts cut to the waist and set four over three on their white background. Grime Ever After and Lucky Inheritance have no approved images yet. Alt text starts with the image's label ("Gameplay capture:", "In-engine capture:" or "Concept art:") and each card labels its image the same way.
- `public/projects/`: Embersave and Hairraiser brand art; `power-hour-club.webp`, `nybec.webp` and `ouran.webp` (the fan translation's patcher at ouran.18hrshift.com) are captures of those live sites, labelled "Site capture". The podcast, Marginalia and the systems art are illustrations drawn in code.
- `public/people/`: avatars and John's photo. John's and Joe's avatars are the round 7 neon pair (`assets/avatars/final/pair-booth-yy.png`), cut into transparent 640px squares by `assets/avatars/crop_avatars.py`. `assets/avatars/README.md` has the generators, the edit script for tweaks and the 1000px PFPs.
- `public/lab/liquid-chrome.webp`: a still of the liquid chrome scene captured from `/lab`, used by the home teaser.

To refresh captures, run `npm run capture:sites` (or name ids: `npm run capture:sites -- sorter nybec`). Each game has a short click path in the script that gets past its menus into play. Look at the results before committing; live sites change.

## Design

Dark tokens with a lime accent, plus blue, orange and magenta. Barlow Condensed for display, Barlow for body, JetBrains Mono for labels. The identity is internet native, AI native, gamer, creative and music, with two orchestrated moments: the character select (selection brackets snap in on hover or focus) and the tag ticker. Games are cartridges; a small equalizer is the music motif.

- Core content renders without JavaScript. Links and buttons are native, focus is visible and the pointer is the browser's own.
- The ticker pauses on hover or with its "Pause motion" checkbox (no JavaScript needed) and is a static row under reduced motion. Equalizer bars play a few beats and rest. The lab starts paused under reduced motion and stops drawing offscreen or in hidden tabs, and disposes its Three.js resources.
- No page overflows horizontally from 320 to 1440px.

## Verification

```bash
npm run lint
bash test.sh
npx playwright install chromium
npm run test:e2e
```

`test.sh` runs TypeScript and a production build. Browser tests start that build on port 3320 and cover the home sections and JSON-LD, the featured spotlight, the ticker pause, every game card and capture, trailers (no YouTube request until asked, then the youtube-nocookie.com player), both profiles (bio, stats, links, project links, games, idea piles, systems dialogs, JSON-LD), the team page and its nav link, the side quests page and its legend, the lab scenes and controls, system dialogs with focus handling, reduced motion, unsupported WebGL, mobile navigation, 320 to 1440px overflow on every page, core content without JavaScript, per-page metadata and share images, the sitemap and robots, em dashes, and the blog zone (the rewrite, rewrite caching off, the short-host redirect, and a Blog link that prefetches nothing from the blog). `tests/player-stats.spec.ts` checks that empty stats are dropped, lists take the plural label, and filled ones render. `tests/ideas.spec.ts` checks every idea's owner, stage, id and pitch. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chromium, or `PLAYWRIGHT_BASE_URL` to test a running server. Test artifacts are ignored by Git.

## Delivery

The `18hrshift-site` Vercel project is connected to this repository (since November 17, 2026) with `main` as its production branch:

- A push to `main` builds and deploys production at 18hrshift.com.
- A push to any other branch builds a preview with its own URL.
- A build that fails is never promoted, and the previous production deployment stays live.

Run the verification checks before pushing `main`, and keep unfinished work on a branch. `.github/workflows/checks.yml` runs lint, `test.sh` and the browser tests on every push and pull request. It reports problems but does not block the Vercel deploy, which runs in parallel.

If Vercel lists a deployment as Blocked, the commit's author is not on the Vercel team. Open the deployment in the Vercel dashboard and authorize the author once.

A manual deploy from a checkout linked to the project (`.vercel/project.json`, gitignored) still works: `vercel deploy` for a preview, `vercel deploy --prod` for production. Verify the project, target and alias after every deploy.
