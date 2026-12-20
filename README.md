# Gurram Pavan Kumar Goud — Personal Leadership Website

A clean, cinematic, bilingual (**English & Telugu**) static website built with plain HTML, CSS, and JavaScript — ready for **GitHub Pages** with zero build tools or dependencies.

## Features
- **Cinematic Design:** Deep navy atmospheric hero, manifesto band, and contact finale paired with crisp light editorial sections and muted gold accents.
- **Full Bilingual Toggle (`EN | తెలుగు`):** Switches every section, table, filter, leader profile modal, and WhatsApp form between English and Telugu and remembers preference via `localStorage`.
- **Key Sections:** About Me, 17 Years IT Experience & Core Competencies, Why Technology Matters in Politics & Governance (6 pillars + comparison table + global proof), 9 Verified Tech-Background Political Leaders (regional filter + interactive modal profiles), Community Focus Areas for Shatrajpally & Vemulawada, and WhatsApp / Instagram / Facebook Connect finale.
- **No Frameworks Required:** Classic static HTML/CSS/JS works directly on GitHub Pages (root or project URL) and previews locally without needing Node.js or build pipelines.

## Repository Structure
```text
├── index.html                        # Main page structure
├── 404.html                          # Branded GitHub Pages 404 page
├── css/
│   └── styles.css                    # Complete responsive design system
├── js/
│   ├── config.js                     # Centralized links, photo, language & contact settings
│   ├── data.js                       # Bilingual EN/TE content & 9 leader profiles
│   └── main.js                       # Toggle, filters, modals, WhatsApp form & motion
├── assets/
│   └── images/
│       └── README.txt                # Portrait photo drop-in instructions
├── .github/workflows/
│   └── deploy-pages.yml              # Optional GitHub Actions deployment workflow
├── .nojekyll                         # Serves static files directly without Jekyll
├── .gitignore                        # Keeps OS/editor junk out of Git
├── CNAME.example                     # Custom domain reference with GitHub Pages DNS IPs
└── robots.txt                        # Search engine crawler rules
```

## Quick Customization (Before Publishing)
1. **Verify Contact Details (`js/config.js`):**
   - **Instagram:** Pre-configured to `@gurrampavankumargoud_official`.
   - **Facebook:** Replace the placeholder search link with your exact Facebook profile or public page URL.
   - **WhatsApp:** Confirm `whatsappNumber` (`919182361954`) is the public number you want visible on a public GitHub repository, or replace it with your dedicated public number.
2. **Add Your Portrait Photo (Optional):**
   - Drop your vertical portrait (recommended 4:5 ratio, 800×1000 px+) into `assets/images/profile.jpg`.
   - In `js/config.js`, change `photoUrl: null` to `photoUrl: "assets/images/profile.jpg"`.
3. **Edit Telugu or English Copy (`js/data.js`):**
   - Every heading, paragraph, timeline item, comparison row, leader profile, and community card lives cleanly in `js/data.js`.

## Preview Locally
You can open `index.html` directly in a browser, or run a tiny local server:
```bash
python3 -m http.server 8000
# Then open http://localhost:8000
```

## Deploy to GitHub Pages

### Option A: Browser Upload (Simplest)
1. Create a **Public** repository named `your-username.github.io` (for your primary site) or any repo name like `portfolio`.
2. Click **Add file → Upload files**, drag in all files and folders from inside this extracted folder (`index.html`, `404.html`, `css/`, `js/`, `assets/`, `.nojekyll`, `README.md`, etc.), and commit to `main`.
3. Go to **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Click **Save**.

### Option B: Push via Git CLI
```bash
git init -b main
git add .
git commit -m "Initial bilingual leadership website"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```
Then enable **Settings → Pages** as above (or select **Source: GitHub Actions** to deploy automatically using `.github/workflows/deploy-pages.yml`).

### Option C: Custom Domain (Optional)
1. Enter your domain under **Settings → Pages → Custom domain**.
2. Point your apex domain `A` records to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` `CNAME` to `YOUR-USERNAME.github.io` (see `CNAME.example` for IPv6 `AAAA` records as well).
3. Wait for DNS propagation, then enable **Enforce HTTPS**.

## Note on Static Hosting
GitHub Pages serves static files only — no user messages or form submissions are stored on the server. The contact form drafts a formatted bilingual message and opens WhatsApp directly.
