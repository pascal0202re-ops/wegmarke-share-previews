# Wegmarke Share Previews - Static Website Portal

This repository contains the static HTML/CSS/JS files for public share preview pages of the **Wegmarke** app. When users share a hiking tour or a waypoint marker, they share a link pointing to this domain. Chat platforms (like WhatsApp, Telegram, Slack, etc.) read the Open Graph `<meta>` tags on these pages to display rich link preview cards (containing map previews, route statistics, titles, and descriptions).

---

## 📂 Repository Structure

```text
wegmarke-share-previews/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow for automatic Pages deployment
├── assets/
│   ├── css/
│   │   └── style.css           # Premium stylesheet (Google Fonts, Light/Dark theme variables, responsive design)
│   ├── js/
│   │   └── main.js             # Client-side GPX simulation & link-copying helpers
│   └── images/
│       ├── logo.svg            # Custom SVG vector trail-marker logo
│       ├── og-index.png        # Open Graph preview image for home page
│       ├── og-tour.png         # Open Graph preview image for tour page
│       ├── og-waypoint.png     # Open Graph preview image for waypoint page
│       ├── tour-map.png        # Map graphic displayed on the tour detail page
│       └── waypoint-photo.png  # Photo graphic displayed on the waypoint detail page
├── tours/
│   └── sample-black-forest.html # Rich page for a shared hiking route (with stats, SVG elevation profile)
├── waypoints/
│   └── sample-viewpoint.html    # Rich page for a shared waypoint marker (coordinates & location links)
├── CNAME                       # Custon Domain mapping placeholder
└── index.html                  # Landing page showcasing the preview link portal
```

---

## 🚀 Step 1: Initialize Git and Push to GitHub

To publish this codebase, you need to create a new repository on GitHub and push these files to it.

1. Open a terminal (PowerShell, Command Prompt, or Git Bash) inside the `wegmarke-share-previews` folder.
2. Run the following Git commands:

```bash
# Initialize local git repository
git init -b main

# Add all files to staging area
git add .

# Create the initial commit
git commit -m "initial: create Wegmarke share previews site with OG tags and CI/CD workflow"

# Link your local repo to a new GitHub repository (replace with your username/repository name)
git remote add origin https://github.com/<your-username>/wegmarke-share-previews.git

# Push the main branch to GitHub
git push -u origin main
```

---

## 🌐 Step 2: Enable GitHub Pages

Once your code is on GitHub, you can configure GitHub Pages to host your static site.

### Recommended Method: GitHub Actions (Automated)

We have already included an automated GitHub Actions deployment workflow under `.github/workflows/deploy.yml`. To enable it:

1. Go to your repository on **GitHub.com**.
2. Click on the **Settings** tab.
3. In the left-hand sidebar under the *Code and automation* section, click on **Pages**.
4. Under the **Build and deployment** section, look for **Source**.
5. Change the source dropdown from **Deploy from a branch** to **GitHub Actions**.
6. The next time you push a commit to the `main` branch, the deployment workflow will run automatically under the **Actions** tab and publish your site!

---

## 📛 Step 3: Configure a Custom Domain (e.g., `share.wegmarke.app`)

To host these previews under a custom domain instead of `<your-username>.github.io/wegmarke-share-previews`, follow these steps:

### 1. Update the CNAME File
Open the `CNAME` file in the root of the repository and replace the placeholder domain (`share.wegmarke.app`) with your exact custom domain name. Ensure it is only a single line with **no** `http://` or trailing slashes.

### 2. Configure DNS Records at your Domain Registrar
Log into the administration panel where you purchased your domain (e.g., GoDaddy, Namecheap, Cloudflare, Google Domains) and add the following records:

#### Option A: If using a Subdomain (e.g., `share.wegmarke.app` - Recommended)
Add a **CNAME** record pointing your subdomain to your default GitHub Pages address:

| Record Type | Host / Name | Value / Destination | TTL |
| :--- | :--- | :--- | :--- |
| **CNAME** | `share` | `<your-username>.github.io.` | Automatic or 1 Hour |

> [!NOTE]
> Make sure to include the trailing dot after `.github.io.` if your DNS provider requests it.

#### Option B: If using an Apex Domain (e.g., `wegmarke.app` directly)
Add four **A records** pointing to GitHub Pages' IP addresses, and optionally four **AAAA records** for IPv6 support:

**A Records (IPv4):**
- Name: `@` (or leave blank) &rarr; Value: `185.199.108.153`
- Name: `@` (or leave blank) &rarr; Value: `185.199.109.153`
- Name: `@` (or leave blank) &rarr; Value: `185.199.110.153`
- Name: `@` (or leave blank) &rarr; Value: `185.199.111.153`

**AAAA Records (IPv6 - Optional):**
- Name: `@` &rarr; Value: `2606:50c0:8000::153`
- Name: `@` &rarr; Value: `2606:50c0:8001::153`
- Name: `@` &rarr; Value: `2606:50c0:8002::153`
- Name: `@` &rarr; Value: `2606:50c0:8003::153`

### 3. Enforce HTTPS in GitHub Settings
1. Go back to your repository's **Settings → Pages** page on GitHub.
2. In the **Custom domain** field, enter your domain (e.g., `share.wegmarke.app`) and click **Save**. (GitHub will verify the DNS configuration).
3. Once DNS verification succeeds (usually takes a few minutes to an hour to propagate), check the **Enforce HTTPS** box to ensure all traffic is secure.

---

## 💬 Debugging Link Previews (WhatsApp, Telegram, Facebook)

Chat clients often cache link preview data. If you update your Open Graph `<meta>` tags and don't see the updates on your device, use these debuggers to force-refresh the cache:

- **Facebook Sharing Debugger** (Works for WhatsApp too): [https://developers.facebook.com/tools/debug/](https://developers.facebook.com/tools/debug/)
- **Telegram Webpage Bot**: Send the `/clean <url>` command to the [@WebpageBot](https://t.me/WebpageBot) on Telegram.
