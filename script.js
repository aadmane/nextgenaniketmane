(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const caseDialog = document.getElementById("case-dialog");
  const dialogClose = document.getElementById("dialog-close");
  const dialogCta = document.getElementById("dialog-cta");
  const toastEl = document.getElementById("toast");
  const inquiryForm = document.getElementById("inquiry-form");
  const formFeedback = document.getElementById("form-feedback");

  // 1. Theme Persistence
  const savedTheme = localStorage.getItem("nextgen-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.setAttribute("data-theme", "light");
  }

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("nextgen-theme", next);
  });

  // 2. Mobile Navigation Drawer
  mobileMenuToggle?.addEventListener("click", () => {
    const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    mobileMenuToggle.setAttribute("aria-expanded", String(!isExpanded));
    if (mobileNav) {
      mobileNav.hidden = isExpanded;
    }
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileMenuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Project Category Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.hidden = !shouldShow;
      });
    });
  });

  // 4. Case Study Modal Data & Handlers
  const caseStudies = {
    hpai: {
      badge: "Dashboard & AI Lab Tracker",
      title: "HP AI Maha Shala — Central Session Dashboard 2026–27",
      problem:
        "Existing artifact-based trackers only worked inside a single private account, preventing trainers across Pune, Nagpur, Mumbai, and Chhatrapati Sambhajinagar from viewing and logging live sessions.",
      solution:
        "Built a standalone, publicly accessible web dashboard with dark/light theme, KPI summary cards, 5 interactive Chart.js visualizations, and lab-to-lab comparison.",
      deliverables: [
        "Centralized session tracking across 4 Maharashtra lab hubs",
        "5 interactive Chart.js visualizations & KPI overview cards",
        "Preserved 493+ historical session records with live demo on GitHub Pages"
      ]
    },
    pcod: {
      badge: "AI-Based Application",
      title: "PCOS CARE+ AI — Multilingual Health Companion",
      problem:
        "Users seeking PCOS health guidance often lack free, privacy-first tools available in regional languages like Marathi and Hindi.",
      solution:
        "Developed a privacy-first, multilingual (Marathi, Hindi, English) PCOS health companion backed by a Python FastAPI server.",
      deliverables: [
        "Multilingual support across Marathi, Hindi, and English",
        "Python FastAPI backend with seeded demo account support",
        "Privacy-first, 100% free architecture"
      ]
    },
    zphs: {
      badge: "Website Creation",
      title: "PM SHRI ZPHS Ganori — Official Web Portal",
      problem:
        "The school needed a unified digital portal to showcase its 10 specialized labs (including Maharashtra's first school AI lab), faculty profiles, and multi-year student activities.",
      solution:
        "Designed and launched a responsive official school web portal highlighting 10 labs, 22 faculty profiles, and 2 years of institutional activities.",
      deliverables: [
        "Dedicated showcase for 10 labs (AI, Robotics, Astronomy, Math & more)",
        "22 faculty profiles and 2-year activity archive",
        "Live deployment on GitHub Pages (aadmane.github.io/zphs-ganori)"
      ]
    },
    hei: {
      badge: "Dashboard Creation",
      title: "LLF | M&E Field Visit Dashboard — Phase 1",
      problem:
        "Field visit tracking data stored in raw Excel spreadsheets made it difficult to monitor pipeline progress at a glance.",
      solution:
        "Created an interactive Monitoring & Evaluation (M&E) web dashboard to present field visit pipelines clearly.",
      deliverables: [
        "Visual M&E Phase 1 field visit tracking interface",
        "Structured Excel dataset integration",
        "Live hosted dashboard on GitHub Pages"
      ]
    },
    rubric: {
      badge: "Dashboard Creation",
      title: "Process Rubrics & Technology Pathway Dashboard",
      problem:
        "Evaluating process rubrics and technology pathway milestones across static documents slowed down reviews.",
      solution:
        "Built a clean, interactive web dashboard to organize process rubrics and technology pathway stages.",
      deliverables: [
        "Interactive rubric and pathway evaluation views",
        "Fast, zero-dependency HTML/CSS/JS frontend",
        "Live hosted dashboard on GitHub Pages"
      ]
    },
    azure: {
      badge: "Website Creation",
      title: "Azure Vivant — Brand & Showcase Website",
      problem:
        "The brand needed a visually engaging online presence to display spaces, galleries, and video walkthroughs.",
      solution:
        "Crafted a responsive, media-rich website with custom CSS styling, image sliders, and embedded video showcases.",
      deliverables: [
        "Responsive multi-section brand layout with custom photography",
        "Interactive gallery & video showcase integration",
        "Live deployment with custom domain support"
      ]
    },
    faceattendance: {
      badge: "AI Biometric & Flask System",
      title: "PM SHRI Smart AI Biometric Attendance System",
      problem:
        "Manual roll-call attendance across Classes 5–12 consumed valuable teaching time and lacked automated class-wise reporting.",
      solution:
        "Engineered a full-stack Flask web application integrating OpenCV Haar Cascade & LBPH face recognition, background RTSP/IP CCTV classroom streaming, asynchronous pyttsx3 voice confirmations, and styled OpenPyXL Excel exports.",
      deliverables: [
        "OpenCV Haar Cascade + LBPH multi-sample face recognition engine with confidence scoring",
        "Classroom RTSP / IP camera continuous streaming & auto-attendance service",
        "Real-time audio confirmation (pyttsx3) & class-wise .xlsx Excel report exports"
      ]
    }
  };

  document.querySelectorAll(".view-case-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const data = key ? caseStudies[key] : null;
      if (!data || !caseDialog) return;

      document.getElementById("dialog-badge").textContent = data.badge;
      document.getElementById("dialog-title").textContent = data.title;
      document.getElementById("dialog-problem").textContent = data.problem;
      document.getElementById("dialog-solution").textContent = data.solution;

      const list = document.getElementById("dialog-deliverables");
      list.innerHTML = "";
      data.deliverables.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });

      caseDialog.showModal();
    });
  });

  dialogClose?.addEventListener("click", () => caseDialog?.close());
  dialogCta?.addEventListener("click", () => caseDialog?.close());

  // Light-dismiss on backdrop click
  caseDialog?.addEventListener("click", (event) => {
    if (event.target === caseDialog) {
      caseDialog.close();
    }
  });

  // 5. Toast & Copy-to-Clipboard
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  // 6. Inquiry Form Handling
  inquiryForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("client-name")?.value.trim() || "";
    const email = document.getElementById("client-email")?.value.trim() || "";
    const service = document.getElementById("service-type")?.value.trim() || "";
    const brief = document.getElementById("project-brief")?.value.trim() || "";

    if (!name || !email || !service || !brief) {
      if (formFeedback) {
        formFeedback.textContent = "Please fill in all fields before sending.";
        formFeedback.className = "form-feedback error";
      }
      return;
    }

    const subject = encodeURIComponent(`[NEXTGEN BY ANIKET] ${service} Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService Needed: ${service}\n\nProject Details:\n${brief}`
    );

    if (formFeedback) {
      formFeedback.textContent = "Opening your email client with the project details...";
      formFeedback.className = "form-feedback success";
    }

    window.location.href = `mailto:aniketmane1907@gmail.com?subject=${subject}&body=${body}`;
    showToast("Inquiry ready to send!");
  });

  // 7. Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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

  // 8. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 9. Interactive 3D Tilt Effect on Cards
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (!reducedMotion && finePointer) {
    const tiltTargets = document.querySelectorAll(
      ".tilt-card, .service-card, .project-card, .stack-card, .process-step"
    );

    tiltTargets.forEach((card) => {
      const isProfile = card.classList.contains("tilt-card");
      const maxTilt = isProfile ? 10 : 6;

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * (maxTilt * 2);
        const rotateX = (0.5 - y) * (maxTilt * 2);

        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 10. Navbar Active Link Highlighting on Scroll
  const navLinks = document.querySelectorAll(".nav-desktop a[href^='#']");
  const sections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href");
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }
})();
