# TEAM_WEBSITE_UPDATES_AUDIT.md

**Repository:** `https://github.com/Kayyy15/IEEE-Website.git`  
**Audit Date:** 2026-12-14  
**Default Branch (`origin/main`):** `c869084`  
**Working Branch Created:** `feature/council-2026-27` (branched from `origin/main`)

---

## 1. Repository State Before Audit

- Local working directory was checked out on `namit-home-ui` (`0a4cbc4`), with local `main` at `ded60f8`.
- Local `main` was **28 commits behind** `origin/main` (`c869084`), and `namit-home-ui` was **27 commits behind** `origin/main`.
- Working tree was clean (no uncommitted modifications).
- After running `git fetch --all --prune`, all remote branches and recent commits were retrieved.

---

## 2. Branches Fetched & Integration Status

| Remote Branch | Latest Commit | Commits Ahead of `origin/main` | Integration Status |
|---|---|---|---|
| `origin/main` | `c869084` | 0 | Default / Production branch |
| `origin/namit-home-ui` | `0a4cbc4` | 0 | Merged into `main` via PR #1 |
| `origin/sarvesh-navbar` | `7a15a65` | 0 | Merged into `main` via PR #2 |
| `origin/riya-contactus` | `433c0a5` | 0 | Merged into `main` via PR #3 |
| `origin/soumadip-events-update` | `c70b4e3` | 0 | Merged into `main` via PR #4 |
| `origin/Soumadip-newregisterbutton-newevent` | `a3a69f9` | 0 | Merged into `main` via PR #5 |
| `origin/sarvesh` | `cbcfb53` | 0 | Merged into `main` via PR #6 |
| `origin/feature/magazine` | `b633f26` | 0 | Merged into `main` via PR #7 |

**Fork Check (via GitHub REST API):**
- `Sarvesh-029/IEEE-Website` has 1 branch (`main` at `2892dd4`), which is an ancestor of `origin/main` (no unmerged commits).

**GitHub CLI Note:**
- `gh` CLI is not installed on this machine; Pull Request metadata was verified directly via the public GitHub REST API (`https://api.github.com/repos/Kayyy15/IEEE-Website/pulls?state=all`).

---

## 3. Contributors, Pull Requests & Website Changes

### Summary Table

| Contributor | Branch / PR | Commits | Files Changed | Feature / Work Completed | Status |
|---|---|---|---|---|---|
| **Karan Shedge (`Kayyy15`)** | `main` (direct commits & PR merges) | `7c4e534`..`ded60f8`, `177b57a`, `3c65799`, `2892dd4`, PR merges #2–#7 | Initial site structure, `index.html`, `about/`, `council/`, `events/`, `faculty/`, `magazine/`, `static/` | Base website architecture, slideshow, About Us page, Magazine page scaffold, event updates, logo link fix in `events.html`, PR integrations | Integrated in `origin/main` |
| **Neha S** | `main` (direct commits) | `73c5560`, `0fc07a2` | `faculty/faculty.html`, `council/council.css` | Updated faculty information; temporarily disabled LinkedIn badge overlays in `council.css` (later re-enabled with `has-link` logic in PR #3) | Integrated in `origin/main` |
| **Namit Yadav (`namit27y-dotcom`)** | `namit-home-ui` / PR #1 | `0a4cbc4` (merged via `9cdd178`) | `home/styles.css` (+779/-677) | Fixed home page spacing and mobile responsiveness | Merged (`2026-09-12`) |
| **Sarvesh Patil (`Sarvesh-029`)** | `sarvesh-navbar` / PR #2 | `def994a`, `7a15a65` (merged via `b67cf82`) | `home/script.js`, `home/styles.css` (plus synced `events/*` from `main`) | Fixed responsive navbar and mobile navigation toggle button | Merged (`2026-12-12`) |
| **Riya Patil (`riya24comp`)** | `riya-contactus` / PR #3 | `5577a06`, `b0ab01d`, `433c0a5` (merged via `76521eb`) | `contact/contact.html`, `contact/contact.css`, `contact/contact.js`, `council/council.html`, `council/council.css`, `council/council.js` | Integrated Web3Forms in Contact Us form + Chrome autofill styling fix; added LinkedIn profile URLs and `.has-link` hover behavior on Council page (`2024–25` and `2025–26`) | Merged (`2026-09-24`) |
| **Soumadip (`dip467` / `soumadip25`)** | `soumadip-events-update` / PR #4 | `8562f8f`, `775ab38`, `87be169`, `dfc92fc` (merged via `9ee6864`) | `events/events.html`, `events/events.css`, `events/events.js`, `home/script.js`, `home/styles.css`, `index.html`, `static/events/*` | Added 3D event flip cards, event details modal/teleport navigation from Home page, compressed event images, and gallery assets | Merged (`2026-09-24`) |
| **Soumadip (`dip467` / `soumadip25`)** | `Soumadip-newregisterbutton-newevent` / PR #5 | `26f909c` (merged via `6f11040`) | `events/events.html`, `events/events.js`, `home/script.js`, `home/styles.css`, `index.html`, `static/events/ROBOWORKSHOP.jpg` | Added event registration button and RoboWorkshop event | Merged (`2026-09-24`) |
| **Riya Patil (`riya24comp`)** | `feature/magazine` / PR #7 | `b633f26` (merged via `60bdde8`) | `magazine/magazine.html`, `magazine/magazine.css`, `magazine/magazine.js` | Integrated 2025–26 Heyzine flipbook (`189c99ddff`) alongside 2024 edition (`5d223b1a27`) and updated Editions sidebar | Merged (`2026-12-12`) |
| **Sarvesh Patil (`Sarvesh-029`)** | `sarvesh` / PR #6 | `728b46d`, `e3d481e` (merged via `c869084`) | `home/theme.css`, `home/theme.js`, `home/script.js`, `index.html`, `about/about.html`, `contact/contact.html`, `council/council.html`, `events/events.html`, `faculty/faculty.html`, `magazine/magazine.html` | Added Light/Dark theme toggle across all pages with `localStorage` persistence and light-mode contrast improvements | Merged (`2026-12-12`) |

---

## 4. Pending / Unintegrated Work & Conflicts

- **Open PRs:** None (`0` open PRs).
- **Closed Unmerged PRs:** None (all 7 PRs `#1`–`#7` are merged into `origin/main`).
- **Branches Ahead of `origin/main`:** None (all 7 remote feature branches have `0` commits ahead of `origin/main`).
- **Conflicts:** None at repository level because all contributor branches are already integrated into `origin/main`.

---

## 5. Current Website Architecture & Findings (Relevant to Council 2026–27)

- **Stack:** Pure static multi-page HTML/CSS/Vanilla JS website (no bundler, no `package.json`, no backend).
- **Theme System (`home/theme.js` + `home/theme.css`):** All pages load `theme.js` in `<head>` and `theme.css` after page styles. New Council UI elements must use CSS custom properties (`--bg-deep`, `--bg-card`, `--text-main`, `--text-muted`, `--accent-primary`, `--theme-border`) so both Dark and Light modes remain legible.
- **Existing Council Page (`council/council.html`, `council/council.css`, `council/council.js`):**
  - Displays a `Slideshow` jumbotron (`static/Slideshow/Slideshow1.jpeg`–`6.jpeg`) with prev/next controls and slide-line indicators.
  - Has a 2-option pill toggle (`2025–26` and `2024–25`) with `team2025` (19 members) and `team2024` (19 members) hardcoded in HTML.
  - **Existing Bugs Observed in `origin/main` Council files:**
    1. `council/council.html` navbar logo link points to `../home/index.html` (broken path) instead of `../index.html`.
    2. `council/council.js` contains a nested `document.addEventListener('DOMContentLoaded', ...)` inside the outer `DOMContentLoaded` handler, meaning the inner LinkedIn-overlay check never executes.
  - **Unused/Unmapped Assets in `static/team25/`:**
    - `img (17).JPG` and `img (20).JPG` exist in `static/team25/` but are not referenced in `council/council.html` (identities unverified, so cannot be safely assigned).
    - `img (24).jpg` (`2040` bytes) is a generic light-blue user silhouette placeholder image.
