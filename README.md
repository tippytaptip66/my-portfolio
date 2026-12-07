# Bento Portfolio — Customization & Image Guide

A mirrored dark Bento-grid developer portfolio inspired by [tadashiamano.vercel.app](https://tadashiamano.vercel.app/).  
Built with zero build tools (**HTML + CSS + Vanilla JS**), so you can edit text, swap images, and deploy anywhere in minutes.

---

## 📁 Project Structure

```text
portfolio/
├── index.html          # Page markup, Welcome Modal, and 5 fullscreen overlays
├── styles.css          # Design tokens, Bento grid layout, responsive rules, animations
├── data.js             # ⭐ All editable content (profile, projects, skills, testimonials, links)
├── app.js              # Interactive logic (confetti, follower counter, overlays, lightbox, keyboard nav)
├── README.md           # This tutorial
└── assets/
    └── images/         # ⭐ Put all your custom PNG/JPG/WebP/SVG images here
```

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
   - Example: `assets/images/avatar-alice.jpg`
3. Open `data.js` and edit or add an entry in `projects`:

```js
projects: [
  {
    title: "My Awesome App",
    subtitle: "Short one-line summary of the project",
    image: "assets/images/project-my-app.png",
    clientName: "Alice",
    clientRole: "Founder of Acme",
    clientAvatar: "assets/images/avatar-alice.jpg",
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

### 4. Update Testimonials & Contact Links

- **Testimonials**: Edit `PORTFOLIO_DATA.testimonials` in `data.js` (quote, author, role, and `avatar` path).
- **Contact Info**: Edit `PORTFOLIO_DATA.contacts` in `data.js`:

```js
contacts: [
  {
    label: "Telegram",
    href: "https://t.me/yourusername",
    icon: "assets/images/telegram.svg",
    bg: "#0088cc"
  },
  {
    label: "Email",
    href: "mailto:you@example.com",
    icon: "assets/images/google.svg",
    bg: "#ffffff"
  }
]
```

---

## 🎨 Customizing Colors & Fonts

Open `styles.css` and edit the CSS variables at the top of the file:

```css
:root {
  --background: #000000;
  --foreground: #ecedee;
  --card: #18181b;
  --primary: #006fee;
  --secondary: #9353d3;
  --success: #17c964;
  --warning: #f5a524;
  --danger: #f31260;
}
```

---

## 🌐 Deploying

Since this is a static site with zero build steps, you can drag-and-drop or push the folder directly to:
- **Vercel** (`vercel --prod` or import GitHub repo)
- **Netlify** (drag & drop the `portfolio/` folder)
- **GitHub Pages** (push to `main` and enable Pages on `/` root)
