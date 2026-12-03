/* =========================================================
   PORTFOLIO INTERACTIVITY (Vanilla JavaScript)
   Beginner-friendly, modular, and dependency-free.
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     1. RESPONSIVE HAMBURGER NAVIGATION
  -------------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close mobile menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  /* -------------------------------------------------------
     2. SMOOTH SCROLLING (Enhanced for older browsers)
  -------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  /* -------------------------------------------------------
     3. SCROLL-BASED REVEAL ANIMATIONS
  -------------------------------------------------------- */
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* -------------------------------------------------------
     4. ACTIVE NAVIGATION HIGHLIGHTING ON SCROLL
  -------------------------------------------------------- */
  const sections = document.querySelectorAll("section[id]");

  const highlightActiveNav = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      const matchingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (matchingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navLinks.forEach((link) => link.classList.remove("active"));
          matchingLink.classList.add("active");
        }
      }
    });
  };

  window.addEventListener("scroll", highlightActiveNav);

  /* -------------------------------------------------------
     5. TYPING ANIMATION IN HERO SECTION
  -------------------------------------------------------- */
  const typingElement = document.getElementById("typing-text");
  const phrases = [
    "Applied AI & Data Analytics",
    "Python & C Programming",
    "Web Development Basics",
    "Problem-Solving & Logic",
    "Database Fundamentals"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function runTypingEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      typingElement.textContent = currentPhrase.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(runTypingEffect, 1500);
        return;
      }
    } else {
      typingElement.textContent = currentPhrase.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    const speed = isDeleting ? 45 : 85;
    setTimeout(runTypingEffect, speed);
  }

  runTypingEffect();

  /* -------------------------------------------------------
     6. DARK / LIGHT MODE TOGGLE (Saved in localStorage)
  -------------------------------------------------------- */
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const htmlRoot = document.documentElement;

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  htmlRoot.setAttribute("data-theme", savedTheme);
  themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlRoot.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    htmlRoot.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    themeIcon.textContent = nextTheme === "dark" ? "☀️" : "🌙";
  });

  /* -------------------------------------------------------
     7. BACK-TO-TOP BUTTON
  -------------------------------------------------------- */
  const backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* -------------------------------------------------------
     8. ACHIEVEMENTS CATEGORY FILTERING
  -------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const achievementCards = document.querySelectorAll(".achievement-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-filter");

      achievementCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  /* -------------------------------------------------------
     9. INTERACTIVE PROJECT DEMO PLACEHOLDER NOTICE
  -------------------------------------------------------- */
  const demoPlaceholderLinks = document.querySelectorAll(".demo-placeholder-link");
  demoPlaceholderLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Live demo link placeholder! Replace the href in index.html with your hosted project URL (e.g., GitHub Pages).");
    });
  });

  /* -------------------------------------------------------
     10. CERTIFICATE & ACHIEVEMENT PREVIEW MODAL
  -------------------------------------------------------- */
  const modal = document.getElementById("preview-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalDesc = document.getElementById("modal-desc");
  const previewButtons = document.querySelectorAll(".preview-btn");

  const openModal = (title, org, date, desc) => {
    modalTitle.textContent = title;
    modalMeta.textContent = `${org} • ${date}`;
    modalDesc.textContent = desc;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  previewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(
        btn.dataset.title,
        btn.dataset.org,
        btn.dataset.date,
        btn.dataset.desc
      );
    });
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  /* -------------------------------------------------------
     11. CONTACT FORM VALIDATION (No Fake Backend)
  -------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Clear previous errors
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("subject-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    formStatus.className = "form-status";
    formStatus.textContent = "";

    let isValid = true;

    if (name.length < 2) {
      document.getElementById("name-error").textContent = "Please enter your name (at least 2 characters).";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      document.getElementById("email-error").textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (subject.length < 3) {
      document.getElementById("subject-error").textContent = "Please enter a short subject.";
      isValid = false;
    }

    if (message.length < 10) {
      document.getElementById("message-error").textContent = "Please write a message of at least 10 characters.";
      isValid = false;
    }

    if (isValid) {
      // Honest client-side response: provides a ready-to-use mailto link instead of faking a server request
      const mailtoLink = `mailto:mahadevan.s@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      formStatus.classList.add("success");
      formStatus.innerHTML = `
        <strong>Form validated!</strong> Because this is a static HTML/CSS/JS portfolio with no backend server,
        click here to send your message via your email app:
        <a href="${mailtoLink}" class="text-link">Open in Email Client →</a>
      `;
      contactForm.reset();
    }
  });

  /* -------------------------------------------------------
     12. FOOTER DYNAMIC YEAR
  -------------------------------------------------------- */
  document.getElementById("current-year").textContent = new Date().getFullYear();
});