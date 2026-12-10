document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     1. Drawer Navigation (Header & Floating Teal Button)
     ------------------------------------------------------- */
  const drawer = document.getElementById("drawer-nav");
  const openTriggers = document.querySelectorAll(".nav-toggle, .floating-menu-btn");
  const closeTriggers = document.querySelectorAll("[data-drawer-close]");

  const setDrawerState = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    openTriggers.forEach((btn) => btn.setAttribute("aria-expanded", String(open)));
    document.body.style.overflow = open ? "hidden" : "";
  };

  openTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = drawer?.classList.contains("is-open");
      setDrawerState(!isOpen);
    });
  });

  closeTriggers.forEach((el) => {
    el.addEventListener("click", () => setDrawerState(false));
  });

  /* -------------------------------------------------------
     2. Hero Device Slideshow (Phone & Laptop Sync)
     ------------------------------------------------------- */
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const laptopImgs = Array.from(document.querySelectorAll(".laptop-img"));
  const modeBtns = Array.from(document.querySelectorAll("[data-hero-select]"));
  const captionEl = document.getElementById("hero-live-caption");
  let heroIndex = 0;
  let heroTimer = null;

  const showHeroSlide = (index) => {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === heroIndex);
    });

    laptopImgs.forEach((img, i) => {
      img.classList.toggle("is-active", i === heroIndex);
    });

    document.querySelectorAll(".device-mode-btn").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.heroSelect) === heroIndex);
    });

    if (captionEl && heroSlides[heroIndex]?.dataset.caption) {
      captionEl.textContent = heroSlides[heroIndex].dataset.caption;
    }
  };

  const resetHeroTimer = () => {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 4200);
  };

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.heroSelect);
      if (!Number.isNaN(idx)) {
        showHeroSlide(idx);
        resetHeroTimer();
      }
    });
  });

  if (heroSlides.length > 1) {
    resetHeroTimer();
  }

  /* -------------------------------------------------------
     3. Scroll Reveal Animation
     ------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------------------------------------------------------
     4. Flow Interactive Step Highlight
     ------------------------------------------------------- */
  const flowCards = document.querySelectorAll(".flow-card");
  flowCards.forEach((card) => {
    card.addEventListener("click", () => {
      flowCards.forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
    });
  });

  /* -------------------------------------------------------
     5. Work Video Player Toggle
     ------------------------------------------------------- */
  document.querySelectorAll("[data-video-player]").forEach((wrap) => {
    const video = wrap.querySelector("video");
    const playBtn = wrap.querySelector(".work-play-overlay");
    if (!video || !playBtn) return;

    const togglePlay = () => {
      if (video.paused) {
        video.play().catch(() => {});
        wrap.classList.add("is-playing");
      } else {
        video.pause();
        wrap.classList.remove("is-playing");
      }
    };

    playBtn.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
  });

  /* -------------------------------------------------------
     6. Banner Counter & Lightbox Modal
     ------------------------------------------------------- */
  const counterCurrent = document.getElementById("banner-counter-current");
  document.querySelectorAll(".banner-card").forEach((card) => {
    const updateCounter = () => {
      if (counterCurrent && card.dataset.bannerIndex) {
        counterCurrent.textContent = card.dataset.bannerIndex;
      }
    };
    card.addEventListener("mouseenter", updateCounter);
    card.addEventListener("focusin", updateCounter);
    card.addEventListener("click", updateCounter);
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");

  const openLightbox = (src, title) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || "";
    if (lightboxTitle) lightboxTitle.textContent = title || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxTitle);
    });
  });

  document.querySelectorAll("[data-lightbox-close]").forEach((closer) => {
    closer.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      if (drawer?.classList.contains("is-open")) setDrawerState(false);
    }
  });

  /* -------------------------------------------------------
     7. Contact Form Handler
     ------------------------------------------------------- */
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("contact-status");

  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("contact-name");
      const sender = nameInput?.value?.trim() || "お客";
      statusEl.textContent = `${sender}様、お問い合わせありがとうございます。内容を確認のうえ折り返しご連絡いたします。`;
      form.reset();
    });
  }
});
