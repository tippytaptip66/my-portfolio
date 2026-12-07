# Bento Portfolio — Customization, Default Text & Image Guide

A dark Bento-grid developer portfolio with an animated **Vanta.js TRUNK** background, interactive project gallery, profile stories, experience timeline, skills grid, and testimonial carousel.  
Built with zero build tools (**HTML + CSS + Vanilla JS**), so you can edit text, swap images, and deploy anywhere in minutes.

---

## 📁 Project Structure

```text
portfolio/
├── index.html          # Page markup, Welcome Modal, and 5 fullscreen overlays
├── styles.css          # Design tokens, Bento grid layout, responsive rules, animations
├── data.js             # ⭐ All editable content (profile, projects, skills, testimonials, links)
├── app.js              # Interactive logic (Vanta background, confetti, followers, overlays, lightbox)
├── README.md           # This guide
└── assets/
    └── images/         # ⭐ Put all your custom PNG/JPG/WebP/SVG images here
```

---

## 📝 Guide: Replacing the Default Text (`the fox and the sheep jump over the wall`)

All personal details (names, handles, locations, emails, phone numbers, company names, client names, and personal stories) have been replaced with the placeholder phrase:

> **`the fox and the sheep jump over the wall`**

Use the table below to replace every placeholder in **`data.js`** (and **`index.html`** `<meta>` tags) with your own information:

| Section in `data.js` | Field | What to Put Instead of `the fox and the sheep jump over the wall` |
| --- | --- | --- |
| `profile` | `fullName` | Your full name (e.g. `"Alex Rivera"`) |
| `profile` | `handle` | Your username or handle (e.g. `"alexrivera"`) |
| `profile` | `location` | Your city & country (e.g. `"Austin, US"`) |
| `profile` | `companies` | Companies or teams you work with (e.g. `"Acme Labs \| Studio X"`) |
| `profile.links[]` | `label` & `href` | Your email (`"mailto:you@example.com"`) and GitHub/LinkedIn URL (`"https://github.com/yourhandle"`) |
| `stories[]` | `title` & `body` | 5 short story titles & paragraphs about your background, workflow, or interests |
| `experience[]` | `company` & `description` | Company name + location (e.g. `"Acme Corp · Remote"`) and 1–2 sentences on what you built |
| `projects[]` | `subtitle` | One-line summary of the project |
| `projects[]` | `clientName` & `clientRole` | Client's name (or `"Internal Project"`) and their role/company |
| `projects[]` | `description` | 2–4 sentences describing the problem, stack, and what you delivered |
| `testimonials[]` | `quote`, `author`, `role` | Client's quote, their name, and their title/company |
| `contacts[]` | `label` & `href` | Platform name (`"Telegram"`, `"WhatsApp"`, `"Email"`, etc.) and your invite/contact URL (`"https://t.me/..."`, `"https://wa.me/..."`, `"mailto:..."`) |

### Also Check `index.html`

At the top of `index.html`, replace `"the fox and the sheep jump over the wall"` in:
- `<title>` (browser tab title)
- `<meta name="description">`, `<meta name="application-name">`, `<meta name="creator">`
- `<meta property="og:title">`, `<meta property="og:description">`
- `<meta name="twitter:title">`, `<meta name="twitter:description">`
- `.section-intro` inside `#overlay-experience` (short 1-line intro above your experience timeline)

> **Quick Tip:** Search your project for `the fox and the sheep jump over the wall` in VS Code (`Ctrl+Shift+F`) to make sure you haven't missed any placeholder!

---

## 🚀 How to Preview Locally

Because modern browsers restrict some features on `file://` URLs, use any local static server:

- **VS Code**: Install the **Live Server** extension, right-click `index.html`, and click **Open with Live Server**.
- **Node.js** (if installed): `npx serve .`
- **Python** (if installed): `python -m http.server 8080`

Then open `http://localhost:8080` (or the port shown).

---

## 🖼️ Tutorial: How to Add Your Own Images

All images live inside `assets/images/` and are wired up in **`data.js`**.  
You can use `.png`, `.jpg`, `.jpeg`, `.webp`, or `.svg` files.

### 1. Replace Your Portrait & Profile Avatar

1. Save your photos into `assets/images/`:
   - **Center Bento Portrait** (transparent PNG recommended so your head cleanly overlaps the top edge of the card): e.g. `assets/images/my-portrait.png`
   - **Circular Profile Avatar** (shown in the Full Name overlay): e.g. `assets/images/my-avatar.jpg`
2. Open `data.js` and update `profile.portraitImage` and `profile.avatarImage`:

```js
profile: {
  fullName: "Your Name",
  handle: "yourhandle",
  location: "Your City, Country",
  companies: "Company A | Company B",
  portraitImage: "assets/images/my-portrait.png",
  avatarImage: "assets/images/my-avatar.jpg",
  // ...
}
```

> **Tip for the Center Portrait:** A portrait PNG with a **removed background** (`~500×700px`) looks best because the image is anchored to the bottom of the center card and intentionally overflows upward over the gap between **Full Name** and **Headline**.

---

### 2. Add or Update Project Screenshots & Client Avatars

1. Drop your project screenshots into `assets/images/` (recommended: **16:9** landscape, e.g. `1280×720` or `1600×900` `.png`/`.webp`):
   - Example: `assets/images/project-my-app.png`
2. Drop client avatars into `assets/images/` (square `1:1`, e.g. `200×200`):
   - Example: `assets/images/avatar-client.jpg`
3. Open `data.js` and edit or add an entry in `projects`:

```js
projects: [
  {
    title: "My Awesome App",
    subtitle: "Short one-line summary of the project",
    image: "assets/images/project-my-app.png",
    clientName: "Client Name",
    clientRole: "Founder of Acme",
    clientAvatar: "assets/images/avatar-client.jpg",
    description: "Describe what you built, the problem you solved, and your role.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"]
  },
  // ...more projects
]
```

The project counter (`01 / 11`), thumbnail strip, and fullscreen lightbox automatically adapt to however many projects you put in this array.

---

### 3. Customize Skill Icons & Badges

1. Add any custom icon (`64×64` or SVG/PNG) to `assets/images/`, e.g. `assets/images/rust.svg`.
2. In `data.js`, edit `skills`:

```js
skills: [
  { name: "Rust", years: "3y", tier: "secondary", icon: "assets/images/rust.svg" },
  // tier options:
  //   "danger"    -> red/pink badge (#f31260)
  //   "primary"   -> blue badge (#006fee)
  //   "secondary" -> purple badge (#9353d3)
]
```

The **Skills** card on the main grid automatically displays the total count (`data.skills.length`).

---

## 🎨 Customizing Colors & Animated Background

- **Theme colors**: Edit the `:root` CSS variables at the top of `styles.css`.
- **Vanta.js TRUNK background**: Edit the `VANTA.TRUNK({ ... })` config at the top of `app.js` (`backgroundColor`, `color`, `spacing`, `chaos`).

---

## 🌐 Deploying

Since this is a static site with zero build steps, you can deploy the folder directly to **GitHub Pages**, **Netlify**, or **Vercel**.
