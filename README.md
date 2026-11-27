# Saraneesh G — Portfolio Website

A responsive, Dark Tech / AI-ML themed portfolio built with static HTML, CSS, and JavaScript.

## Structure
- `index.html` — Main portfolio page (Hero, About & Education, Skills, Projects, Certifications, Contact)
- `styles.css` — Dark slate/cyan/emerald theme and responsive layout
- `script.js` — Mobile navigation, skill category filters, scroll reveal, copy email, and Formspree/mailto contact form
- `assets/` — Optional folder for your profile photo and downloadable resume PDF

## Quick Setup
1. **Profile Photo (optional):** Save your headshot as `assets/profile.jpg`. If omitted, the site automatically displays a clean `SG` monogram avatar.
2. **Downloadable Resume PDF:** Save your preferred resume PDF as `assets/Saraneesh_G_Resume.pdf` so the **Download Resume** buttons work.
3. **Contact Form (optional Formspree):** By default, submitting the contact form opens the visitor's email client via `mailto:saraneesh55@gmail.com`. To send directly from the page, create a free form at [Formspree](https://formspree.io/) and paste your endpoint URL into the `action=""` attribute of `<form id="contactForm">` in `index.html`.
4. **Project Links:** Update the GitHub links on the 3 project cards in `index.html` if you want each card to point to a specific repository instead of your main GitHub profile.

## Preview Locally
Open `index.html` directly in any browser, or run a quick local server:
```powershell
npx serve .
```

## Deploy
Upload the folder to **GitHub Pages**, **Netlify**, or **Vercel** — no build step required.
