# ✦ PrimeCraft — Premium Creative Agency Website

A clean, portable React + Vite + TypeScript + Tailwind CSS website. No backend required. Deployable anywhere — GitHub Pages, Vercel, Netlify, Cloudflare Pages.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** (build tool)
- **Tailwind CSS 3** (styling)
- **React Router v7** (client-side routing)
- **Lucide React** (icons)
- **Formspree** (contact form, free tier)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 3. Build for production

```bash
npm run build
```

Output goes to `./dist/` — ready to deploy anywhere.

---

## Deploying to GitHub Pages

### Step 1 — Set the base path

Open `vite.config.ts` and update the `base` field:

```ts
// If your repo URL is: https://username.github.io/primecraft/
base: '/primecraft/',

// If using a custom domain OR repo is named username.github.io:
base: '/',
```

### Step 2 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The workflow file at `.github/workflows/deploy.yml` will automatically build and deploy on every push to `main`

Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

---

## Setting Up the Contact Form

The contact form uses **Formspree** — free, no server needed.

1. Go to [https://formspree.io](https://formspree.io) and create a free account
2. Click **New Form**, set the destination email to `primecraftwork@gmail.com`
3. Copy the form ID (looks like `xpwzqrjb`)
4. Open `src/pages/Contact.tsx` and replace:

```ts
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
```

with your actual ID:

```ts
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwzqrjb';
```

> **No Formspree?** The form has a built-in fallback — it will open the user's default email client with all fields pre-filled.

---

## Deploying to Other Platforms

### Vercel
```bash
npm i -g vercel
vercel
```
Set `base: '/'` in `vite.config.ts`. No other changes needed.

### Netlify
Drag and drop the `dist/` folder to [app.netlify.com](https://app.netlify.com), or connect your GitHub repo. Add a `_redirects` file in `public/`:
```
/* /index.html 200
```

### Cloudflare Pages
Connect your GitHub repo in the Cloudflare dashboard. Build command: `npm run build`. Output directory: `dist`.

---

## Customising Your Site

| What to change | Where |
|---|---|
| Agency name / logo | `src/components/Navbar.tsx`, `src/components/Footer.tsx` |
| Hero text | `src/pages/Home.tsx` |
| Services & pricing | `src/pages/Services.tsx` |
| Portfolio projects | `src/pages/Portfolio.tsx` |
| Team members | `src/pages/About.tsx` |
| Contact email | `src/pages/Contact.tsx`, `src/components/Footer.tsx` |
| Colors / fonts | `tailwind.config.js`, `src/index.css` |
| Social links | `src/components/Footer.tsx` |
| Page title & meta | `index.html` |

---

## Project Structure

```
primecraft/
├── .github/
│   └── workflows/
│       └── deploy.yml        ← GitHub Pages auto-deploy
├── public/                   ← Static assets (favicon, images)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Portfolio.tsx
│   │   └── Contact.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

© PrimeCraft. Built with intention.
