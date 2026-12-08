(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const year = document.querySelector("#year");
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  const filterButtons = document.querySelectorAll(".filter__btn");
  const projects = document.querySelectorAll(".project");
  const modal = document.querySelector("#arch-modal");
  const content = document.querySelector("#arch-content");

  if (year) year.textContent = String(new Date().getFullYear());

  const closeNav = () => {
    nav?.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  };

  toggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  const hero = document.querySelector(".hero");
  const heroZoom = document.querySelector(".hero__zoom");
  const heroStage = document.querySelector(".hero__stage");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let heroRaf = 0;

  const updateHeroZoom = () => {
    heroRaf = 0;
    if (!hero || reduceMotion) return;

    const rect = hero.getBoundingClientRect();
    const total = Math.max(rect.height, 1);
    // 0 at top of banner, 1 as banner scrolls away
    const progress = Math.min(Math.max(-rect.top / total, 0), 1);

    const zoomScale = 1 + progress * 0.42;
    const contentScale = 1 + progress * 0.12;
    const fade = 1 - progress * 0.85;
    const lift = progress * -36;

    if (heroZoom) {
      heroZoom.style.transform = `scale(${zoomScale})`;
    }
    if (heroStage) {
      heroStage.style.transform = `translateY(${lift}px) scale(${contentScale})`;
      heroStage.style.opacity = String(Math.max(fade, 0));
    }
  };

  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
    if (!heroRaf) {
      heroRaf = requestAnimationFrame(updateHeroZoom);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateHeroZoom();

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      projects.forEach((project) => {
        const tags = (project.dataset.tags || "").split(/\s+/);
        const show = filter === "all" || tags.includes(filter);
        project.classList.toggle("is-hidden", !show);
      });
    });
  });

  const animateCount = (el) => {
    const target = Number(el.dataset.count || 0);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = `${value.toFixed(decimals)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const countEls = document.querySelectorAll("[data-count]");
  let counted = false;

  const maybeCount = () => {
    if (counted) return;
    const skills = document.querySelector("#skills");
    if (!skills) return;
    const rect = skills.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      counted = true;
      countEls.forEach(animateCount);
    }
  };

  window.addEventListener("scroll", maybeCount, { passive: true });
  maybeCount();

  const revealTargets = document.querySelectorAll(
    ".about__grid, .project, .stat, .skill-cell, .timeline > li, .contact__form, .contact__aside"
  );
  revealTargets.forEach((el) => el.setAttribute("data-reveal", ""));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\n${message}`
    );

    if (status) {
      status.textContent = "Opening your email client…";
    }

    window.location.href = `mailto:prathmpatil2818@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
  });

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const listItems = (items = []) =>
    items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  const renderArchitecture = (project) => {
    const tags = (project.tags || [])
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");

    const layers = (project.architecture || [])
      .map(
        (layer, index) => `
        <div class="arch-layer">
          <span class="arch-layer__idx">${index + 1}</span>
          <p class="arch-layer__text">${escapeHtml(layer)}</p>
        </div>`
      )
      .join("");

    const chips = (project.stack || [])
      .map((item) => `<span class="arch-chip">${escapeHtml(item)}</span>`)
      .join("");

    const impact = project.impact?.length
      ? `<div class="arch-section">
          <h3>Measured impact</h3>
          <div class="arch-impact">${project.impact
            .map((item) => `<span>${escapeHtml(item)}</span>`)
            .join("")}</div>
        </div>`
      : "";

    const link = project.link
      ? `<a class="btn" href="${escapeHtml(project.link)}" target="_blank" rel="noopener">${escapeHtml(
          project.linkLabel || "Open project"
        )}</a>`
      : "";

    return `
      <div class="arch-hero">
        <div class="arch-hero__tags">${tags}</div>
        <h2 id="arch-title">${escapeHtml(project.title)}</h2>
        <p class="arch-hero__sub">${escapeHtml(project.subtitle || "")}</p>
        <p class="arch-hero__overview">${escapeHtml(project.overview || "")}</p>
      </div>

      <div class="arch-section">
        <h3>System architecture</h3>
        <div class="arch-layers">${layers}</div>
      </div>

      <div class="arch-section">
        <h3>Request / data flow</h3>
        <ol class="arch-flow">${listItems(project.flow)}</ol>
      </div>

      <div class="arch-section">
        <h3>Engineering ownership</h3>
        <ul class="arch-list">${listItems(project.engineering)}</ul>
      </div>

      <div class="arch-section">
        <h3>Design decisions</h3>
        <ul class="arch-list">${listItems(project.decisions)}</ul>
      </div>

      <div class="arch-section">
        <h3>Tech stack</h3>
        <div class="arch-chips">${chips}</div>
      </div>

      ${impact}

      <div class="arch-actions">
        ${link}
        <button class="btn btn--ghost" type="button" data-close-modal>Close</button>
      </div>
    `;
  };

  let lastFocus = null;

  const openModal = (id) => {
    const project = window.PROJECTS?.[id];
    if (!project || !modal || !content) return;

    lastFocus = document.activeElement;
    content.innerHTML = renderArchitecture(project);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".arch-modal__close")?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (content) content.innerHTML = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  projects.forEach((card) => {
    const open = () => openModal(card.dataset.project);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  modal?.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });
})();
