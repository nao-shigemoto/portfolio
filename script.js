document.addEventListener("DOMContentLoaded", () => {
  // トップのアーチ内スライドショー
  const heroSlides = document.querySelectorAll(".hero-slideshow .hero-slide");
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      heroSlides[currentSlide].classList.remove("is-active");
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add("is-active");
    }, 3500);
  }

  // モバイルナビゲーション開閉
  const navToggle = document.querySelector(".nav-toggle");
  const globalNav = document.querySelector(".global-nav");

  if (navToggle && globalNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = globalNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    globalNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        globalNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // スクロール時のフェードイン表示
  const revealTargets = document.querySelectorAll(".reveal");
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
      { threshold: 0.12 }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // ライトボックスモーダル（制作実績の拡大表示）
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");

  const openLightbox = (src, title) => {
    if (!lightbox || !lightboxImg || !lightboxTitle) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || "";
    lightboxTitle.textContent = title || "";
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
      const src = trigger.getAttribute("data-lightbox-src");
      const title = trigger.getAttribute("data-lightbox-title");
      if (src) openLightbox(src, title);
    });
  });

  document.querySelectorAll("[data-lightbox-close]").forEach((closer) => {
    closer.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox?.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  // Works動画のクリック再生・一時停止
  document.querySelectorAll("[data-video-player]").forEach((wrap) => {
    const video = wrap.querySelector("video");
    if (!video) return;

    const syncState = () => {
      wrap.classList.toggle("is-playing", !video.paused && !video.ended);
    };

    wrap.addEventListener("click", () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });

    video.addEventListener("play", syncState);
    video.addEventListener("pause", syncState);
    video.addEventListener("ended", syncState);
  });

  // Back to Top・ロゴクリックで最上部へスムーズスクロール
  document.querySelectorAll(".back-to-top, .logo").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // お問い合わせフォーム送信（入力内容をGmail作成画面へ引き継ぐ案内を表示）
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name")?.value.trim() || "";
      const email = document.getElementById("contact-email")?.value.trim() || "";
      const subject = document.getElementById("contact-subject")?.value.trim() || "";
      const message = document.getElementById("contact-message")?.value.trim() || "";

      const bodyText = `お名前: ${name}\nメールアドレス: ${email}\n\n${message}`;
      const gmailUrl =
        "https://mail.google.com/mail/?view=cm&fs=1&to=nao.shigemoto@gmail.com" +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(bodyText)}`;

      contactStatus.innerHTML = "";
      const msgNode = document.createTextNode("ご入力ありがとうございます。");
      const link = document.createElement("a");
      link.href = gmailUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "こちらからGmailを開いて送信";
      const endNode = document.createTextNode("できます。");
      contactStatus.append(msgNode, link, endNode);

      contactForm.reset();
    });
  }
});
