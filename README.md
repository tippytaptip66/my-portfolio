# Bento Developer Portfolio

An interactive dark Bento-grid developer portfolio featuring an animated **Vanta.js TRUNK** background, smooth card transitions, and fullscreen modal views.

## Features

- **Bento Grid Dashboard** — Single-viewport responsive layout on desktop (`4` columns) and mobile (`1` column with smart reordering).
- **Animated Background** — Interactive **Vanta.js TRUNK** generative ring animation (`p5.js`) with mouse/touch controls and an automatic Canvas 2D fallback.
- **Interactive Cards & Overlays**:
  - **Welcome Modal** with celebratory confetti burst on initial load.
  - **Headline Switcher** that cycles through developer roles with confetti feedback.
  - **Projects Gallery** (`11` projects) with a thumbnail strip, tech stack pills, and a fullscreen image lightbox.
  - **Profile & Stories** overlay with an interactive story carousel.
  - **Experience Timeline** with role history and stack tags.
  - **Skills Grid** (`20` tools) with color-coded experience year badges.
  - **Testimonials Carousel** with pagination dots and keyboard navigation.
  - **Follower Counter** with persistent state and toast notifications.

## Tech Stack

- **HTML5 / CSS3** (CSS Grid, Flexbox, Custom Properties, responsive breakpoints)
- **Vanilla JavaScript** (modular `data.js` configuration + `app.js` state & animations)
- **Vanta.js + p5.js** for the animated background
- **Google Fonts** (`Montserrat` & `Roboto`)

## Running Locally

Open the folder with any static server (such as VS Code Live Server, `npx serve .`, or `python -m http.server 8080`) and visit `http://localhost:8080`.
