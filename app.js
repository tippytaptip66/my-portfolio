(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // ---------------------------------------------------------------------------
  // Custom Neon Dot Cursor (desktop fine pointers)
  // ---------------------------------------------------------------------------
  const neonCursor = document.getElementById("neon-cursor");
  if (neonCursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.documentElement.classList.add("has-custom-cursor");
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let cursorRaf = null;

    const updateCursor = () => {
      currentX += (targetX - currentX) * 0.35;
      currentY += (targetY - currentY) * 0.35;
      neonCursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        cursorRaf = requestAnimationFrame(updateCursor);
      } else {
        cursorRaf = null;
      }
    };

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!neonCursor.classList.contains("is-visible")) {
        currentX = targetX;
        currentY = targetY;
        neonCursor.classList.add("is-visible");
      }
      const interactive = e.target && e.target.closest("a, button, [role='button'], .project-hero-btn");
      neonCursor.classList.toggle("is-hover", Boolean(interactive));
      if (!cursorRaf) {
        cursorRaf = requestAnimationFrame(updateCursor);
      }
    });

    window.addEventListener("mousedown", () => neonCursor.classList.add("is-down"));
    window.addEventListener("mouseup", () => neonCursor.classList.remove("is-down"));
    document.addEventListener("mouseleave", () => neonCursor.classList.remove("is-visible"));
  }

  // ---------------------------------------------------------------------------
  // Animated Vanta.js TRUNK Background (with Canvas 2D fallback if offline)
  // ---------------------------------------------------------------------------
  const vantaEl = document.getElementById("vanta-bg");
  if (vantaEl && window.VANTA && typeof window.VANTA.TRUNK === "function") {
    window.VANTA.TRUNK({
      el: "#vanta-bg",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      backgroundColor: 0x222426,
      color: 0x3b40a2,
      spacing: 10.0,
      chaos: 10.0
    });
  } else if (vantaEl) {
    // Offline / fallback animated concentric trunk rings
    const bgCanvas = document.createElement("canvas");
    bgCanvas.style.cssText = "width:100%;height:100%;display:block;";
    vantaEl.appendChild(bgCanvas);
    const bctx = bgCanvas.getContext("2d");
    let t = 0;
    const resizeBg = () => {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
    };
    resizeBg();
    window.addEventListener("resize", resizeBg);
    const drawFallbackTrunk = () => {
      const w = bgCanvas.width;
      const h = bgCanvas.height;
      bctx.fillStyle = "#222426";
      bctx.fillRect(0, 0, w, h);
      bctx.strokeStyle = "rgba(59, 64, 162, 0.55)";
      bctx.lineWidth = 1.1;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy);
      for (let r = 55; r < maxR; r += 16) {
        bctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.1) {
          const n = Math.sin(a * 5 + t + r * 0.025) * 14 + Math.cos(a * 3 - t * 0.8 + r * 0.02) * 10;
          const x = cx + Math.cos(a) * (r + n);
          const y = cy + Math.sin(a) * (r + n);
          if (a === 0) bctx.moveTo(x, y);
          else bctx.lineTo(x, y);
        }
        bctx.stroke();
      }
      t += 0.012;
      requestAnimationFrame(drawFallbackTrunk);
    };
    drawFallbackTrunk();
  }

  // ---------------------------------------------------------------------------
  // Lightweight Confetti Engine (matches canvas-confetti bursts)
  // ---------------------------------------------------------------------------
  const confettiCanvas = document.getElementById("confetti-canvas");
  const ctx = confettiCanvas.getContext("2d");
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function fireConfetti(originX = 0.5, originY = 0.55) {
    const colors = ["#006fee", "#9353d3", "#17c964", "#f5a524", "#f31260", "#ffffff"];
    const cx = window.innerWidth * originX;
    const cy = window.innerHeight * originY;

    for (let i = 0; i < 75; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
      const speed = 5 + Math.random() * 9;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        gravity: 0.25,
        alpha: 1
      });
    }

    if (!animId) {
      renderConfetti();
    }
  }

  function renderConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter((p) => p.alpha > 0.02 && p.y < confettiCanvas.height + 30);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.alpha -= 0.008;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(renderConfetti);
    } else {
      animId = null;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // ---------------------------------------------------------------------------
  // Toast Notifications (react-hot-toast style)
  // ---------------------------------------------------------------------------
  const toastContainer = document.getElementById("toast-container");

  function showToast(message, icon = "⚠️") {
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("toast-exit");
      toast.addEventListener("animationend", () => toast.remove(), { once: true });
    }, 3000);
  }

  // ---------------------------------------------------------------------------
  // Hydrate Bento Grid from data.js
  // ---------------------------------------------------------------------------
  document.getElementById("profile-full-name").textContent = data.profile.fullName;
  document.getElementById("profile-overlay-name").textContent = data.profile.fullName;
  document.getElementById("profile-handle").textContent = data.profile.handle;
  document.getElementById("profile-location").textContent = data.profile.location;
  document.getElementById("profile-companies").textContent = data.profile.companies;
  document.getElementById("img-portrait").src = data.profile.portraitImage;
  document.getElementById("profile-avatar").src = data.profile.avatarImage;
  document.getElementById("img-hearts").src = data.profile.heartsImage;
  document.getElementById("img-testimonial").src = data.profile.testimonialImage;

  // Build 3D extruded slice stacks for Heart and Thumbs-Up icons
  function mount3DIcon(imgId) {
    const img = document.getElementById(imgId);
    if (!img || !img.parentElement) return;
    const floatWrap = document.createElement("div");
    floatWrap.className = "icon-3d-float";
    const model = document.createElement("div");
    model.className = "icon-3d-model";
    const totalLayers = 15;
    const depth = 18; // px total extrusion thickness
    for (let i = 0; i < totalLayers; i++) {
      const z = -depth / 2 + (i / (totalLayers - 1)) * depth;
      const layer = document.createElement("img");
      layer.src = img.src;
      layer.alt = i === totalLayers - 1 ? img.alt : "";
      if (i !== totalLayers - 1) layer.setAttribute("aria-hidden", "true");
      layer.className = "icon-3d-layer";
      layer.style.transform = `translateZ(${z.toFixed(2)}px)`;
      // Shade back/middle slices for realistic 3D side-wall depth
      const shade = 0.52 + (i / (totalLayers - 1)) * 0.48;
      if (i < totalLayers - 1) {
        layer.style.filter = `brightness(${shade.toFixed(2)})`;
      } else {
        layer.style.filter = "drop-shadow(0 10px 16px rgba(0, 0, 0, 0.45))";
      }
      model.appendChild(layer);
    }
    floatWrap.appendChild(model);
    img.replaceWith(floatWrap);
  }
  mount3DIcon("img-hearts");
  mount3DIcon("img-testimonial");
  document.getElementById("projects-stat-number").textContent = data.profile.projectsStat;
  document.getElementById("projects-stat-label").textContent = data.profile.projectsSubtitle;
  document.getElementById("testimonial-stat-number").textContent = data.profile.testimonialStat || "Coming Soon";
  document.getElementById("testimonial-stat-label").textContent = data.profile.testimonialSubtitle || "Client Testimonials";
  document.getElementById("experience-years").textContent = data.profile.experienceYears;
  document.getElementById("skills-count").textContent = data.skills.length;

  // Profile links
  const profileLinksEl = document.getElementById("profile-links");
  data.profile.links.forEach((link) => {
    const a = document.createElement("a");
    a.href = link.href;
    a.target = link.href.startsWith("http") ? "_blank" : "_self";
    a.rel = "noopener noreferrer";
    a.textContent = link.label;
    profileLinksEl.appendChild(a);
  });

  // Contact grid
  const contactGridEl = document.getElementById("contact-grid");
  data.contacts.forEach((item) => {
    const a = document.createElement("a");
    a.href = item.href;
    a.target = item.href.startsWith("http") ? "_blank" : "_self";
    a.rel = "noopener noreferrer";
    a.className = "contact-tile";
    a.style.backgroundColor = item.bg;
    a.setAttribute("aria-label", item.label);
    a.innerHTML = `<img src="${item.icon}" alt="${item.label}" />`;
    contactGridEl.appendChild(a);
  });

  // ---------------------------------------------------------------------------
  // Welcome Modal + Staggered Card Reveal
  // ---------------------------------------------------------------------------
  const welcomeModal = document.getElementById("welcome-modal");
  const bentoCards = document.querySelectorAll(".bento-card");

  function revealBentoCards() {
    bentoCards.forEach((card, idx) => {
      card.classList.add("bento-reveal");
      setTimeout(() => {
        card.classList.add("is-visible");
      }, idx * 55);
    });
  }

  function dismissWelcomeModal() {
    if (welcomeModal.hidden) return;
    welcomeModal.hidden = true;
    revealBentoCards();
  }

  document.getElementById("welcome-x").addEventListener("click", dismissWelcomeModal);
  document.getElementById("welcome-close").addEventListener("click", dismissWelcomeModal);
  document.getElementById("welcome-start").addEventListener("click", dismissWelcomeModal);
  welcomeModal.addEventListener("click", (e) => {
    if (e.target === welcomeModal) dismissWelcomeModal();
  });

  // Fire initial welcome confetti
  window.addEventListener("load", () => {
    fireConfetti(0.5, 0.55);
  });

  // ---------------------------------------------------------------------------
  // Headline Cycle + Confetti
  // ---------------------------------------------------------------------------
  let headlineIdx = 0;
  const headlineTextEl = document.getElementById("headline-text");
  headlineTextEl.textContent = data.headlines[0];

  document.getElementById("card-headline").addEventListener("click", () => {
    headlineIdx = (headlineIdx + 1) % data.headlines.length;
    headlineTextEl.textContent = data.headlines[headlineIdx];
    fireConfetti(0.58, 0.3);
  });

  // ---------------------------------------------------------------------------
  // Followers Counter + 5-Minute Auto-Follow
  // Uses /api/follow on Vercel (global per-IP) with localStorage fallback
  // ---------------------------------------------------------------------------
  const FOLLOW_KEY = "portfolio_has_followed_v2";
  const FOLLOW_IP_KEY = "portfolio_followed_ips_v2";
  const FOLLOW_COUNT_KEY = "portfolio_follower_count_v2";
  const AUTO_FOLLOW_MS = 5 * 60 * 1000; // 5 minutes
  const followersCountEl = document.getElementById("followers-count");
  const followersLabelEl = document.getElementById("followers-label");
  const followHintEl = document.getElementById("follow-hint");

  let followerCount = Number(localStorage.getItem(FOLLOW_COUNT_KEY)) || data.profile.initialFollowers;
  let visitorIp = null;
  let autoFollowTimer = null;
  let apiAvailable = false;
  let serverFollowed = false;

  function updateFollowerUI() {
    followersCountEl.textContent = followerCount;
    followersLabelEl.textContent = `${followerCount} Users Followed`;
    if (followHintEl) {
      const followed = hasAlreadyFollowed();
      followHintEl.textContent = followed ? "Followed ✓" : "Click to follow";
      followHintEl.classList.toggle("is-followed", followed);
    }
  }
  updateFollowerUI();

  function getFollowedIps() {
    try {
      return JSON.parse(localStorage.getItem(FOLLOW_IP_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function hasAlreadyFollowed() {
    if (serverFollowed) return true;
    if (!apiAvailable && localStorage.getItem(FOLLOW_KEY) === "true") return true;
    if (!apiAvailable && visitorIp && getFollowedIps().includes(visitorIp)) return true;
    return false;
  }

  function scheduleAutoFollow() {
    if (autoFollowTimer) clearTimeout(autoFollowTimer);
    if (!hasAlreadyFollowed()) {
      autoFollowTimer = setTimeout(() => triggerFollow(true), AUTO_FOLLOW_MS);
    }
  }

  async function triggerFollow(isAuto = false) {
    if (apiAvailable) {
      try {
        const res = await fetch("/api/follow", { method: "POST" });
        const json = await res.json().catch(() => ({}));
        if (res.ok && typeof json.count === "number") {
          followerCount = json.count;
          serverFollowed = true;
          localStorage.setItem(FOLLOW_KEY, "true");
          localStorage.setItem(FOLLOW_COUNT_KEY, String(followerCount));
          if (autoFollowTimer) {
            clearTimeout(autoFollowTimer);
            autoFollowTimer = null;
          }
          updateFollowerUI();
          fireConfetti(0.25, 0.65);
          showToast("Thanks for following!", "❤️");
          return;
        }
        if (res.status === 400) {
          serverFollowed = true;
          updateFollowerUI();
          if (!isAuto) showToast(json.error || "This IP has already followed.", "⚠️");
          return;
        }
      } catch {
        // Fall back to localStorage if API is unreachable
      }
    }

    if (hasAlreadyFollowed()) {
      if (!isAuto) showToast("This IP has already followed.", "⚠️");
      return;
    }
    followerCount += 1;
    localStorage.setItem(FOLLOW_KEY, "true");
    localStorage.setItem(FOLLOW_COUNT_KEY, String(followerCount));
    if (visitorIp) {
      const ips = getFollowedIps();
      if (!ips.includes(visitorIp)) {
        ips.push(visitorIp);
        localStorage.setItem(FOLLOW_IP_KEY, JSON.stringify(ips));
      }
    }
    if (autoFollowTimer) {
      clearTimeout(autoFollowTimer);
      autoFollowTimer = null;
    }
    updateFollowerUI();
    fireConfetti(0.25, 0.65);
    showToast("Thanks for following!", "❤️");
  }

  // Initialize from Vercel /api/follow if available, otherwise fall back to ipify + localStorage
  (async () => {
    try {
      const res = await fetch("/api/follow", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (typeof json.count === "number") {
          apiAvailable = true;
          followerCount = json.count;
          serverFollowed = Boolean(json.followed);
          updateFollowerUI();
          scheduleAutoFollow();
          return;
        }
      }
    } catch {
      // Not on Vercel or API not configured yet
    }

    try {
      const ipRes = await fetch("https://api.ipify.org?format=json");
      if (ipRes.ok) {
        const ipJson = await ipRes.json();
        if (ipJson && ipJson.ip) visitorIp = ipJson.ip;
      }
    } catch {
      // Ignore ipify failure
    }
    scheduleAutoFollow();
  })();

  document.getElementById("card-followers").addEventListener("click", () => {
    triggerFollow(false);
  });

  // ---------------------------------------------------------------------------
  // Overlay Management
  // ---------------------------------------------------------------------------
  const overlays = {
    projects: document.getElementById("overlay-projects"),
    profile: document.getElementById("overlay-profile"),
    experience: document.getElementById("overlay-experience"),
    skills: document.getElementById("overlay-skills"),
    testimonial: document.getElementById("overlay-testimonial")
  };
  let activeOverlay = null;

  function openOverlay(name) {
    closeAllOverlays();
    const el = overlays[name];
    if (!el) return;
    el.hidden = false;
    activeOverlay = name;
    document.body.style.overflow = "hidden";
  }

  function closeAllOverlays() {
    Object.values(overlays).forEach((el) => {
      el.hidden = true;
    });
    activeOverlay = null;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-overlay]").forEach((btn) => {
    btn.addEventListener("click", closeAllOverlays);
  });

  document.getElementById("card-projects").addEventListener("click", () => openOverlay("projects"));
  document.getElementById("card-name").addEventListener("click", () => openOverlay("profile"));
  document.getElementById("card-experience").addEventListener("click", () => openOverlay("experience"));
  document.getElementById("card-skills").addEventListener("click", () => openOverlay("skills"));
  document.getElementById("card-testimonial").addEventListener("click", () => openOverlay("testimonial"));

  // ---------------------------------------------------------------------------
  // Project Gallery + Lightbox
  // ---------------------------------------------------------------------------
  let projectIdx = 0;
  const projectCounterEl = document.getElementById("project-counter");
  const projectHeroImgEl = document.getElementById("project-hero-img");
  const projectTitleEl = document.getElementById("project-title");
  const projectSubtitleEl = document.getElementById("project-subtitle");
  const projectClientAvatarEl = document.getElementById("project-client-avatar");
  const projectClientNameEl = document.getElementById("project-client-name");
  const projectClientRoleEl = document.getElementById("project-client-role");
  const projectDescEl = document.getElementById("project-description");
  const projectStackEl = document.getElementById("project-stack");
  const projectLinksEl = document.getElementById("project-links");
  const projectThumbsEl = document.getElementById("project-thumbs");
  const lightboxEl = document.getElementById("project-lightbox");
  const lightboxImgEl = document.getElementById("lightbox-img");

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function renderProjectThumbs() {
    projectThumbsEl.innerHTML = "";
    data.projects.forEach((proj, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "project-thumb-btn" + (idx === projectIdx ? " is-active" : "");
      btn.setAttribute("aria-label", `View ${proj.title}`);
      btn.innerHTML = `<img src="${proj.image}" alt="${proj.title}" />`;
      btn.addEventListener("click", () => {
        projectIdx = idx;
        renderProject();
      });
      projectThumbsEl.appendChild(btn);
    });
  }

  function renderProject() {
    const total = data.projects.length;
    const p = data.projects[projectIdx];
    projectCounterEl.textContent = `${pad2(projectIdx + 1)} / ${pad2(total)}`;
    projectHeroImgEl.src = p.image;
    projectHeroImgEl.alt = p.title;
    projectTitleEl.textContent = p.title;
    projectSubtitleEl.textContent = p.subtitle;
    projectClientAvatarEl.src = p.clientAvatar;
    projectClientAvatarEl.alt = p.clientName;
    projectClientNameEl.textContent = p.clientName;
    projectClientRoleEl.textContent = p.clientRole;
    projectDescEl.textContent = p.description;

    projectStackEl.innerHTML = "";
    p.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "pill";
      span.textContent = tech;
      projectStackEl.appendChild(span);
    });

    projectLinksEl.innerHTML = "";
    if (p.repoUrl) {
      const a = document.createElement("a");
      a.href = p.repoUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "project-link-btn is-secondary";
      a.textContent = "View on GitHub";
      projectLinksEl.appendChild(a);
    }
    if (p.liveUrl) {
      const a = document.createElement("a");
      a.href = p.liveUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "project-link-btn";
      a.textContent = "Live Demo";
      projectLinksEl.appendChild(a);
    }

    const thumbButtons = projectThumbsEl.querySelectorAll(".project-thumb-btn");
    thumbButtons.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === projectIdx);
      if (idx === projectIdx) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  renderProjectThumbs();
  renderProject();

  document.getElementById("project-prev").addEventListener("click", () => {
    projectIdx = (projectIdx - 1 + data.projects.length) % data.projects.length;
    renderProject();
  });

  document.getElementById("project-next").addEventListener("click", () => {
    projectIdx = (projectIdx + 1) % data.projects.length;
    renderProject();
  });

  document.getElementById("project-image-trigger").addEventListener("click", () => {
    const p = data.projects[projectIdx];
    lightboxImgEl.src = p.image;
    lightboxImgEl.alt = p.title;
    lightboxEl.hidden = false;
  });

  function closeLightbox() {
    lightboxEl.hidden = true;
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });

  // ---------------------------------------------------------------------------
  // Profile Stories Carousel
  // ---------------------------------------------------------------------------
  let storyIdx = 0;
  const storyTitleEl = document.getElementById("story-title");
  const storyCounterEl = document.getElementById("story-counter");
  const storyBodyEl = document.getElementById("story-body");

  function renderStory() {
    const s = data.stories[storyIdx];
    storyTitleEl.textContent = s.title;
    storyCounterEl.textContent = `${pad2(storyIdx + 1)} / ${pad2(data.stories.length)}`;
    storyBodyEl.textContent = s.body;
  }
  renderStory();

  document.getElementById("story-prev").addEventListener("click", () => {
    storyIdx = (storyIdx - 1 + data.stories.length) % data.stories.length;
    renderStory();
  });

  document.getElementById("story-next").addEventListener("click", () => {
    storyIdx = (storyIdx + 1) % data.stories.length;
    renderStory();
  });

  // ---------------------------------------------------------------------------
  // Experience Timeline
  // ---------------------------------------------------------------------------
  const timelineEl = document.getElementById("experience-timeline");
  data.experience.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    const pills = entry.stack.map((t) => `<span class="pill">${t}</span>`).join("");
    item.innerHTML = `
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-top">
        <h3 class="timeline-role">${entry.role}</h3>
        <span class="timeline-period">${entry.period}</span>
      </div>
      <div class="timeline-company">${entry.company}</div>
      <p class="timeline-desc">${entry.description}</p>
      <div class="pill-list" style="margin-top: 12px;">${pills}</div>
    `;
    timelineEl.appendChild(item);
  });

  // ---------------------------------------------------------------------------
  // Skills Grid
  // ---------------------------------------------------------------------------
  const skillsGridEl = document.getElementById("skills-grid");
  data.skills.forEach((skill) => {
    const item = document.createElement("div");
    item.className = "skill-item";
    item.innerHTML = `
      <div class="skill-icon-wrap">
        <img src="${skill.icon}" alt="${skill.name}" class="skill-icon" />
        <span class="skill-badge badge-${skill.tier}">${skill.years}</span>
      </div>
      <span class="skill-name">${skill.name}</span>
    `;
    skillsGridEl.appendChild(item);
  });

  // ---------------------------------------------------------------------------
  // Testimonial Carousel (or "Coming Soon" state when empty)
  // ---------------------------------------------------------------------------
  let testimonialIdx = 0;
  const tQuoteEl = document.getElementById("testimonial-quote");
  const tAvatarEl = document.getElementById("testimonial-avatar");
  const tAuthorEl = document.getElementById("testimonial-author");
  const tRoleEl = document.getElementById("testimonial-role");
  const tDotsEl = document.getElementById("testimonial-dots");
  const tPrevBtn = document.getElementById("testimonial-prev");
  const tNextBtn = document.getElementById("testimonial-next");
  const tStarsRow = document.querySelector("#overlay-testimonial .stars-row");
  const tAuthorWrap = document.querySelector("#overlay-testimonial .testimonial-author-wrap");

  function renderTestimonialDots() {
    tDotsEl.innerHTML = "";
    if (!data.testimonials || data.testimonials.length <= 1) return;
    data.testimonials.forEach((t, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot-btn" + (idx === testimonialIdx ? " is-active" : "");
      btn.setAttribute("aria-label", `Testimonial ${idx + 1} by ${t.author}`);
      btn.innerHTML = `<span class="dot-pip"></span>`;
      btn.addEventListener("click", () => {
        testimonialIdx = idx;
        renderTestimonial();
      });
      tDotsEl.appendChild(btn);
    });
  }

  function renderTestimonial() {
    if (!data.testimonials || data.testimonials.length === 0) {
      tQuoteEl.textContent = "Coming Soon";
      tQuoteEl.style.fontSize = "clamp(1.75rem, 3vw, 2.5rem)";
      tQuoteEl.style.fontWeight = "700";
      if (tStarsRow) tStarsRow.hidden = true;
      if (tAuthorWrap) tAuthorWrap.hidden = true;
      tPrevBtn.hidden = true;
      tNextBtn.hidden = true;
      tDotsEl.hidden = true;
      return;
    }

    if (tStarsRow) tStarsRow.hidden = false;
    if (tAuthorWrap) tAuthorWrap.hidden = false;
    const showNav = data.testimonials.length > 1;
    tPrevBtn.hidden = !showNav;
    tNextBtn.hidden = !showNav;
    tDotsEl.hidden = !showNav;

    const t = data.testimonials[testimonialIdx];
    tQuoteEl.textContent = t.quote;
    tQuoteEl.style.fontSize = "";
    tQuoteEl.style.fontWeight = "";
    tAvatarEl.src = t.avatar;
    tAvatarEl.alt = t.author;
    tAuthorEl.textContent = t.author;
    tRoleEl.textContent = t.role;

    const dots = tDotsEl.querySelectorAll(".dot-btn");
    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === testimonialIdx));
  }

  renderTestimonialDots();
  renderTestimonial();

  tPrevBtn.addEventListener("click", () => {
    if (!data.testimonials || data.testimonials.length <= 1) return;
    testimonialIdx = (testimonialIdx - 1 + data.testimonials.length) % data.testimonials.length;
    renderTestimonial();
  });

  tNextBtn.addEventListener("click", () => {
    if (!data.testimonials || data.testimonials.length <= 1) return;
    testimonialIdx = (testimonialIdx + 1) % data.testimonials.length;
    renderTestimonial();
  });

  // ---------------------------------------------------------------------------
  // Global Keyboard Navigation (Escape, Left/Right Arrows)
  // ---------------------------------------------------------------------------
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightboxEl.hidden) {
        closeLightbox();
      } else if (activeOverlay) {
        closeAllOverlays();
      } else if (!welcomeModal.hidden) {
        dismissWelcomeModal();
      }
      return;
    }

    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const delta = e.key === "ArrowRight" ? 1 : -1;
      if (activeOverlay === "projects" && lightboxEl.hidden) {
        projectIdx = (projectIdx + delta + data.projects.length) % data.projects.length;
        renderProject();
      } else if (activeOverlay === "profile") {
        storyIdx = (storyIdx + delta + data.stories.length) % data.stories.length;
        renderStory();
      } else if (activeOverlay === "testimonial" && data.testimonials && data.testimonials.length > 1) {
        testimonialIdx = (testimonialIdx + delta + data.testimonials.length) % data.testimonials.length;
        renderTestimonial();
      }
    }
  });
})();
