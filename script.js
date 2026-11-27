// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme toggle (persisted in localStorage)
const rootEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  rootEl.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme") || "light";
    const next = current === "light" ? "dark" : "light";
    rootEl.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

// Scroll progress bar + Floating back-to-top button
const scrollProgress = document.getElementById("scrollProgress");
const floatingTop = document.getElementById("floatingTop");

window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (floatingTop) {
      floatingTop.classList.toggle("show", scrollTop > 420);
    }
  },
  { passive: true }
);

if (floatingTop) {
  floatingTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Role rotator in hero
const roleRotator = document.getElementById("roleRotator");
const roles = [
  "Aspiring Data Scientist",
  "Python Developer",
  "AI/ML Enthusiast",
  "Anomaly Detection Builder",
];
if (roleRotator) {
  let roleIdx = 0;
  setInterval(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    roleRotator.textContent = roles[roleIdx];
  }, 2800);
}

// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Active nav link on scroll
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[data-nav]");
if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.dataset.nav === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

// Skill category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    skillCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// Scroll reveal animation
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Copy email button
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    } catch {
      btn.textContent = "saraneesh55@gmail.com";
    }
  });
});

// Modals: Resume Preview & Project Case Studies
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = false;
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = true;
}

const openResumeBtn = document.getElementById("openResumeModal");
if (openResumeBtn) {
  openResumeBtn.addEventListener("click", () => openModal("resumeModal"));
}

const printResumeBtn = document.getElementById("printResumeBtn");
if (printResumeBtn) {
  printResumeBtn.addEventListener("click", () => {
    const frame = document.getElementById("resumeFrame");
    if (frame && frame.contentWindow) {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    }
  });
}

const projectDetails = {
  latentguard: {
    badge: "Smart India Hackathon (SIH)",
    title: "LatentGuard – AI-Driven Anomaly Detection in Component Burn-In & Screening",
    problem:
      "Electronic components undergo burn-in and screening tests where subtle measurement anomalies can indicate early-life failure risks that manual thresholds often miss.",
    approach:
      "Built an unsupervised machine learning pipeline using Isolation Forest and Local Outlier Factor (LOF) in Python/Scikit-learn, exposed through a FastAPI backend and consumed by React web and Flutter mobile interfaces.",
    highlights: [
      "Preprocessed component test telemetry with Pandas and NumPy.",
      "Flagged abnormal measurement patterns for early risk detection.",
      "Delivered cross-platform visibility via FastAPI + React + Flutter.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Isolation Forest", "LOF", "FastAPI", "React", "Flutter"],
  },
  inspection: {
    badge: "Capstone Project",
    title: "Smart Inspection and Risk Prevention System",
    problem:
      "Manual inspection workflows are time-consuming and prone to inconsistent hazard tracking across operational environments.",
    approach:
      "Designed a Python-based automated inspection workflow that standardizes check steps, flags potential operational safety risks early, and improves overall inspection efficiency.",
    highlights: [
      "Automated repetitive inspection steps for consistent reporting.",
      "Enabled early identification of safety risks and preventive actions.",
    ],
    stack: ["Python", "Workflow Automation", "Risk Analysis"],
  },
  foodapp: {
    badge: "Team Project (4 Members)",
    title: "Smart Food Donation App",
    problem:
      "Surplus food often goes to waste due to the lack of real-time coordination between donors, NGOs, and delivery volunteers.",
    approach:
      "Collaborated in a 4-member team to build a cross-platform Flutter application backed by Firebase and Google Maps API, featuring donor, NGO/volunteer, and admin roles.",
    highlights: [
      "Implemented full donation lifecycle tracking: Available → Accepted → Picked Up → Delivered.",
      "Integrated Firebase Authentication, Cloud Firestore, Storage, and Cloud Messaging.",
      "Used Google Maps API for location-aware pickup and delivery coordination.",
    ],
    stack: ["Flutter", "Firebase Auth", "Cloud Firestore", "Cloud Storage", "Cloud Messaging", "Google Maps API"],
  },
};

document.querySelectorAll(".project-detail-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.project;
    const data = projectDetails[key];
    if (!data) return;

    document.getElementById("projectModalBadge").textContent = data.badge;
    document.getElementById("projectModalTitle").textContent = data.title;
    document.getElementById("projectModalBody").innerHTML = `
      <h4>Problem</h4>
      <p class="muted">${data.problem}</p>
      <h4>Solution &amp; Architecture</h4>
      <p class="muted">${data.approach}</p>
      <h4>Key Highlights</h4>
      <ul class="project-highlights">
        ${data.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <h4>Tech Stack</h4>
      <div class="tag-list">
        ${data.stack.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    `;
    openModal("projectModal");
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      backdrop.hidden = true;
    }
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.hidden = true;
    });
  }
});

// Contact form: Formspree if action is configured, otherwise mailto fallback
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const action = contactForm.getAttribute("action");
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (action && action.startsWith("https://")) {
      formStatus.textContent = "Sending...";
      try {
        const res = await fetch(action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm),
        });
        if (res.ok) {
          formStatus.textContent = "Thanks! Your message has been sent.";
          contactForm.reset();
        } else {
          formStatus.textContent = "Could not send right now. Please email saraneesh55@gmail.com.";
        }
      } catch {
        formStatus.textContent = "Network error. Please email saraneesh55@gmail.com.";
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:saraneesh55@gmail.com?subject=${subject}&body=${body}`;
    formStatus.textContent = "Opening your email client...";
  });
}
