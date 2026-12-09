/* ==========================================================================
   Dharaneenthira R — Portfolio Interactivity (Vanilla JavaScript)
   ========================================================================== */

(function () {
  "use strict";

  const PROJECT_DETAILS = {
    "smart-city-route": {
      category: "Web & Routing",
      title: "Smart City Route – Traffic-Aware Route Planning",
      description:
        "A web application engineered to evaluate urban road conditions and suggest traffic-aware routes so commuters can plan smarter city travel.",
      highlights: [
        "Built backend routing workflows with Python and Django.",
        "Implemented interactive route handling and UI updates in JavaScript.",
        "Structured for clean separation between routing logic and web presentation."
      ],
      tags: ["Python", "Django", "JavaScript"]
    },
    "lpg-gas-alert": {
      category: "Embedded / IoT",
      title: "Smart LPG Gas Leakage Alert System",
      description:
        "An Arduino-based embedded safety monitor using an MQ-2 gas sensor to detect LPG concentration spikes and trigger timely leakage alerts.",
      highlights: [
        "Interfaced the MQ-2 gas sensor with an Arduino microcontroller for continuous monitoring.",
        "Configured threshold-based detection logic to flag unsafe gas levels quickly.",
        "Designed as a practical home and kitchen safety prototype."
      ],
      tags: ["Arduino", "MQ-2 Sensor", "Embedded Systems"]
    },
    "pet-rescue": {
      category: "Web Application",
      title: "Pet Rescue Web Application",
      description:
        "A Django web application built to coordinate stray and rescued pet listings, rescue reporting, and adoption inquiries in one structured portal.",
      highlights: [
        "Developed full-stack views, models, and templates using Django.",
        "Organized rescue case submissions and pet profile browsing workflows.",
        "Focused on clear navigation for adopters and rescue volunteers."
      ],
      tags: ["Django", "Python", "Web Development"]
    },
    "ai-placement": {
      category: "AI & Career Tech",
      title: "AI Placement Preparation Ecosystem",
      description:
        "A centralized placement readiness platform concept designed to guide engineering students through technical practice, interview preparation, and skill tracking.",
      highlights: [
        "Structured around end-to-end student placement preparation needs.",
        "Combines guided practice modules with AI-assisted readiness workflows.",
        "Designed to help students organize and measure interview preparation."
      ],
      tags: ["AI Concepts", "Software Development", "Placement Readiness"]
    }
  };

  /* ---------- Helpers ---------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Mobile Navigation Menu ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ---------- Header Shadow, Scroll Progress, Scroll-Spy Edge & Back-to-Top ---------- */
  const siteHeader = document.querySelector(".site-header");
  const scrollProgressEl = document.getElementById("scroll-progress");
  const backToTopFab = document.getElementById("back-to-top-fab");
  const backToTopLink = document.querySelector(".back-to-top-link");
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function updateActiveNav(activeId) {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${activeId}`);
    });
  }

  function handleScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 12);
    }
    if (scrollProgressEl && document.documentElement) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(100, Math.max(0, (scrollY / scrollable) * 100)) : 0;
      scrollProgressEl.style.width = `${progress.toFixed(1)}%`;
    }
    if (backToTopFab) {
      backToTopFab.classList.toggle("is-visible", scrollY > 420);
    }
    if (scrollY < 80) {
      updateActiveNav("home");
    } else if (
      document.documentElement &&
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24
    ) {
      updateActiveNav("contact");
    }
  }

  window.addEventListener("scroll", handleScrollUI, { passive: true });
  handleScrollUI();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  }

  if (backToTopFab) {
    backToTopFab.addEventListener("click", scrollToTop);
  }

  if (backToTopLink) {
    backToTopLink.addEventListener("click", (event) => {
      event.preventDefault();
      scrollToTop();
    });
  }

  /* ---------- Active Nav Scroll-Spy ---------- */
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Section Scroll Reveal ---------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -30px 0px", threshold: 0.02 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Hero Role Typing Animation ---------- */
  const typedRoleEl = document.getElementById("typed-role");
  const roles = [
    "Software Developer",
    "Web Developer",
    "Embedded Systems Builder"
  ];

  if (typedRoleEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tickRole = () => {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx -= 1;
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          window.setTimeout(tickRole, 350);
          return;
        }
        window.setTimeout(tickRole, 45);
      } else {
        charIdx += 1;
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          window.setTimeout(tickRole, 1900);
          return;
        }
        window.setTimeout(tickRole, 75);
      }
    };

    window.setTimeout(tickRole, 2000);
  }

  /* ---------- Filter Helper (Skills & Projects) ---------- */
  function setupCategoryFilter(buttonSelector, itemSelector, dataAttr, categoryAttr) {
    const buttons = Array.from(document.querySelectorAll(buttonSelector));
    const items = Array.from(document.querySelectorAll(itemSelector));
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filterValue = btn.getAttribute(dataAttr);

        buttons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });

        items.forEach((item) => {
          const categories = (item.getAttribute(categoryAttr) || "").split(/\s+/);
          const show = filterValue === "all" || categories.includes(filterValue);
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  setupCategoryFilter(
    "[data-skill-filter]",
    ".skill-card",
    "data-skill-filter",
    "data-skill-category"
  );

  setupCategoryFilter(
    "[data-project-filter]",
    ".project-card",
    "data-project-filter",
    "data-project-category"
  );

  /* ---------- Project Details Modal ---------- */
  const modalEl = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCategoryEl = document.getElementById("modal-category");
  const modalTitleEl = document.getElementById("modal-title");
  const modalDescEl = document.getElementById("modal-description");
  const modalHighlightsEl = document.getElementById("modal-highlights");
  const modalTagsEl = document.getElementById("modal-tags");
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerBtn) {
    const project = PROJECT_DETAILS[projectId];
    if (!project || !modalEl) return;

    lastFocusedTrigger = triggerBtn || null;
    modalCategoryEl.textContent = project.category;
    modalTitleEl.textContent = project.title;
    modalDescEl.textContent = project.description;

    modalHighlightsEl.innerHTML = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlightsEl.appendChild(li);
    });

    modalTagsEl.innerHTML = "";
    project.tags.forEach((tag) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = tag;
      modalTagsEl.appendChild(li);
    });

    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project-id"), btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modalEl) {
    modalEl.addEventListener("click", (event) => {
      if (event.target === modalEl) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalEl && !modalEl.hidden) {
      closeProjectModal();
    }
  });

  /* ---------- Placeholder Links & Copy Email ---------- */
  document.querySelectorAll('.placeholder-link[data-placeholder="true"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.getAttribute("data-placeholder-label") || "Link";
      showToast(`${label} is a placeholder — update index.html with your actual details.`);
    });
  });

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const value = copyEmailBtn.getAttribute("data-copy-value") || "";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = value;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }
        copyEmailBtn.textContent = "Copied";
        showToast(`Email copied to clipboard: ${value}`);
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch (err) {
        showToast("Unable to copy automatically. Please select and copy manually.");
      }
    });
  }

  /* ---------- Contact Form Validation ---------- */
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorMessage = document.getElementById("error-message");
  const formStatus = document.getElementById("form-status");

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    const hasError = Boolean(message);
    errorEl.textContent = message;
    inputEl.classList.toggle("is-invalid", hasError);
    if (hasError) {
      inputEl.setAttribute("aria-invalid", "true");
    } else if (typeof inputEl.removeAttribute === "function") {
      inputEl.removeAttribute("aria-invalid");
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    [
      [nameInput, errorName],
      [emailInput, errorEmail],
      [messageInput, errorMessage]
    ].forEach(([inputEl, errorEl]) => {
      if (inputEl && errorEl) {
        inputEl.addEventListener("input", () => {
          if (errorEl.textContent) {
            setFieldError(inputEl, errorEl, "");
          }
        });
      }
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formStatus) formStatus.textContent = "";

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();
      let isValid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorName, "Please enter at least 2 characters.");
        isValid = false;
      } else {
        setFieldError(nameInput, errorName, "");
      }

      if (!validateEmail(emailVal)) {
        setFieldError(emailInput, errorEmail, "Please enter a valid email address.");
        isValid = false;
      } else {
        setFieldError(emailInput, errorEmail, "");
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorMessage, "Please enter a message of at least 10 characters.");
        isValid = false;
      } else {
        setFieldError(messageInput, errorMessage, "");
      }

      if (!isValid) return;

      if (formStatus) {
        formStatus.textContent = `Thanks, ${nameVal}! Form validation succeeded (connect a backend or Formspree endpoint to deliver messages).`;
      }
      showToast("Message validated successfully.");
      contactForm.reset();
    });
  }

  /* ---------- Interactive Hero Particle Network Canvas ---------- */
  const heroCanvas = document.getElementById("hero-canvas");
  if (heroCanvas && typeof heroCanvas.getContext === "function") {
    const ctx = heroCanvas.getContext("2d");
    const heroSection = document.getElementById("home");
    if (ctx && heroSection) {
      let width = 0;
      let height = 0;
      let particles = [];
      let rafId = null;
      let pointer = { x: null, y: null };

      const initParticles = () => {
        const rect = heroSection.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(300, rect.width || window.innerWidth);
        height = Math.max(320, rect.height || 620);
        heroCanvas.width = Math.floor(width * dpr);
        heroCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = width < 768 ? 24 : 44;
        particles = Array.from({ length: count }, (_, idx) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: idx % 3 === 0 ? 2.2 : 1.5,
          color: idx % 2 === 0 ? "rgba(56, 189, 248, 0.7)" : "rgba(129, 140, 248, 0.65)"
        }));
      };

      const drawFrame = (animate) => {
        ctx.clearRect(0, 0, width, height);
        const linkDist = width < 768 ? 95 : 130;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (animate) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist = Math.hypot(dx, dy);
            if (dist < linkDist) {
              const alpha = (1 - dist / linkDist) * 0.22;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          if (pointer.x !== null && pointer.y !== null) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 150) {
              const alpha = (1 - dist / 150) * 0.35;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1.1;
              ctx.stroke();
            }
          }
        }
      };

      const tick = () => {
        if (!document.hidden) {
          drawFrame(true);
        }
        rafId = window.requestAnimationFrame(tick);
      };

      initParticles();
      if (prefersReducedMotion || typeof window.requestAnimationFrame !== "function") {
        drawFrame(false);
      } else {
        tick();
      }

      heroSection.addEventListener("mousemove", (event) => {
        const rect = heroSection.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
      });

      heroSection.addEventListener("mouseleave", () => {
        pointer.x = null;
        pointer.y = null;
      });

      window.addEventListener("resize", () => {
        initParticles();
        if (prefersReducedMotion) drawFrame(false);
      });

      document.addEventListener("visibilitychange", () => {
        if (document.hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !prefersReducedMotion && !rafId && typeof window.requestAnimationFrame === "function") {
          tick();
        }
      });
    }
  }
})();
