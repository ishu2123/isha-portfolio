# Isha KC — Portfolio Website

A modern, responsive personal portfolio built with React + Vite.

---

## ⚡ Quick Start (Run Locally)

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:5173 in your browser
```

---

## 📁 Project Structure

```
isha-portfolio/
├── src/
│   ├── components/      ← One file per section (Navbar, Hero, etc.)
│   ├── context/         ← ThemeContext (dark/light mode)
│   ├── data/            ← Edit projects.js, skills.js, timeline.js to update content
│   ├── styles/          ← One CSS file per component
│   ├── assets/          ← Put your profile photo here as profile.jpg
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## 🖼️ Adding Your Profile Photo

1. Save your photo as `profile.jpg` inside `src/assets/`
2. Open `src/components/Hero.jsx`
3. Find this line near the top:
   ```js
   const PROFILE_IMG = 'https://images.unsplash.com/...'
   ```
4. Replace it with:
   ```js
   import profileImg from '../assets/profile.jpg'
   const PROFILE_IMG = profileImg
   ```

---

## ✉️ EmailJS Setup (Send Emails to Gmail)

This lets the contact form deliver messages directly to your Gmail inbox — for free.

### Step 1 — Create an EmailJS account
Go to [https://www.emailjs.com/](https://www.emailjs.com/) and sign up for free.

### Step 2 — Connect Gmail
- Dashboard → **Email Services** → **Add New Service**
- Choose **Gmail** → click **Connect Account** and log in with `ishuesa@gmail.com`
- Give it any name (e.g. "portfolio_gmail") → **Create Service**
- **Copy the Service ID** (looks like `service_abc123`)

### Step 3 — Create an Email Template
- Dashboard → **Email Templates** → **Create New Template**
- Set the template content like this:

  **Subject:** `{{subject}} — from {{from_name}}`

  **Body:**
  ```
  You received a new message from your portfolio!

  Name: {{from_name}}
  Email: {{from_email}}

  Message:
  {{message}}
  ```
- Click **Save** → **Copy the Template ID** (looks like `template_xyz789`)

### Step 4 — Get your Public Key
- Top-right menu → **Account** → **General** tab
- Copy your **Public Key** (looks like `AbCdEfGhIjKlMnOp`)

### Step 5 — Paste into the code
Open `src/components/Contact.jsx` and replace the three placeholder strings:

```js
const EMAILJS_SERVICE_ID  = 'service_abc123'    // ← your Service ID
const EMAILJS_TEMPLATE_ID = 'template_xyz789'   // ← your Template ID
const EMAILJS_PUBLIC_KEY  = 'AbCdEfGhIjKlMnOp'  // ← your Public Key
```

That's it! The free plan includes 200 emails/month — more than enough for a portfolio.

---

## 🚀 Deploy to GitHub Pages

### Step 1 — Create a GitHub repo
- Go to [github.com](https://github.com) → **New Repository**
- Name it `isha-portfolio` (must match `base` in `vite.config.js`)
- Keep it public

### Step 2 — Update vite.config.js
Make sure the `base` matches your repo name exactly:
```js
base: '/isha-portfolio/',
```

### Step 3 — Push your code
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/isha-portfolio.git
git push -u origin main
```

### Step 4 — Deploy
```bash
npm run deploy
```
This builds the project and pushes it to a `gh-pages` branch automatically.

### Step 5 — Enable GitHub Pages
- Go to your repo on GitHub → **Settings** → **Pages**
- Under **Source**, select branch: `gh-pages`, folder: `/ (root)`
- Click **Save**

Your portfolio will be live at:
`https://YOUR_USERNAME.github.io/isha-portfolio/`

> **Tip:** Every time you make changes, just run `npm run deploy` again.

---

## 🎨 Customization

| What to change | Where |
|---|---|
| Add / remove projects | `src/data/projects.js` |
| Adjust skill levels | `src/data/skills.js` |
| Add education / jobs | `src/data/timeline.js` |
| Update social links | `src/components/Hero.jsx` and `Footer.jsx` |
| Change colors | `src/styles/global.css` (CSS variables at top) |
| Update CV download | `src/components/About.jsx` — add your PDF to `public/isha-cv.pdf` |

---

## 🛠️ Tech Stack

- React 18 + Vite
- React Icons
- EmailJS
- Pure CSS (no frameworks — fully custom)
- GitHub Pages for hosting
