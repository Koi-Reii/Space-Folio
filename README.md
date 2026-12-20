# reii's site

Calm, dark personal site: home, blog, photos (with a colour wheel), art, links, about.
Built with Astro. Hosted free on GitHub Pages. Edited from a browser at `/admin`, no code.

## Day to day (no code)

1. Go to `https://YOUR-SITE/admin/`
2. Sign in with your GitHub token (see below).
3. Edit **Profile and status** (status, bio, links), write a **Blog post**, or add **Photos / Art**.
4. Press **Publish**. The site rebuilds and updates in about a minute.

Photos: upload one, the site works out its colours itself, and it appears on the wheel. If a photo lands
under the wrong colour, set the "Colour override" field (0-360: 0 red, 60 yellow, 120 green, 220 blue, 280 purple).

## One-time setup

### 1. Put the code on GitHub
1. Create an empty **public** repo on github.com (e.g. `reio`). Don't add a README.
2. In this folder:
   ```
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/reio.git
   git push -u origin main
   ```
3. Open `public/admin/config.yml` and change `repo:` to `YOUR_USERNAME/reio` (then commit and push).

### 2. Turn on hosting
Repo -> **Settings -> Pages -> Source: GitHub Actions**. The first deploy runs automatically.
Your site: `https://YOUR_USERNAME.github.io/reio/` (or `https://YOUR_USERNAME.github.io/` if the repo is named `YOUR_USERNAME.github.io`).

### 3. Create your editing token (this is what makes it "only you")
1. GitHub -> profile picture -> **Settings -> Developer settings -> Personal access tokens -> Fine-grained tokens -> Generate new token**.
2. Repository access: **Only select repositories** -> your repo.
3. Permissions -> Repository permissions -> **Contents: Read and write**. Nothing else.
4. Set a long expiry (or none), generate, and copy the token into a password manager.
5. Open `/admin/`, click **Sign In with Token**, paste it. Your browser remembers it.

The admin page itself is public, but without a token that can write to your repo it can do nothing.
Never put the token in a file, a commit or a screenshot. If it leaks, delete it on GitHub and make a new one.

## Working on it locally
```
npm install
npm run dev        # http://localhost:4321
```
Open `http://localhost:4321/admin/` in Chrome or Edge and choose "Work with Local Repository" to edit files directly.

## Privacy
- Photos are re-encoded at build time, which strips EXIF data (including GPS location). Originals sit in `src/uploads`
  and are *not* published as-is. They are still in the public repo, though. If a photo reveals where you live,
  remove the location from it before uploading.
- Don't put a raw email or phone number on the site. Use a social link instead.
- The status is public. Anyone can read it.

## Files you might touch
- `src/data/site.json` - status, bio, links (the admin edits this)
- `src/styles/global.css` - colours and fonts (top of the file)
- `src/components/Gallery.astro` - the colour wheel
- `src/content/posts|photos|art` - your content
- `scripts/make-samples.mjs` - made the 5 placeholder photos. Delete them in the admin once you have your own.

## Optional: Cloudflare
Not needed. Token sign-in covers it. A Cloudflare Worker would only give you a "Sign in with GitHub" button instead of pasting a token.
