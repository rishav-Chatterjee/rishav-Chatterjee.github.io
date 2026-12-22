<div align="center">

# 🚀 Rishav Chatterjee — Developer Portfolio

**Full-Stack Engineer · Real-Time Web Apps · 7 Years of Experience**

_Crafting reliable, high-performance web applications_

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Deployed on GitHub Pages](https://img.shields.io/badge/Deployed-GitHub_Pages-222?style=flat-square&logo=github)](https://rishav-chatterjee.github.io)

[![Portfolio Preview](public/og-image.png)](https://rishav-chatterjee.github.io)

> 🔗 **Live Site:** [rishav-chatterjee.github.io](https://rishav-chatterjee.github.io)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Projects Showcased](#-projects-showcased)
- [Contact](#-contact)

---

## 👨‍💻 About

This is the source code for my personal developer portfolio — a fast, responsive, single-page application built with **Next.js 16** and deployed via **GitHub Actions** to **GitHub Pages**.

The portfolio highlights my experience as a Full-Stack MERN Developer at **DigiAIR Technologies & Analytics Pvt. Ltd.**, my technical skills, featured projects, and ways to get in touch.

---

## ✨ Features

- ⚡ **Static Export** — blazing-fast load times via Next.js `output: 'export'`
- 📱 **Fully Responsive** — works seamlessly on mobile, tablet, and desktop
- 🎨 **Modern UI** — clean design with Tailwind CSS and Shadcn UI components
- 🤖 **CI/CD Pipeline** — auto-deploys to GitHub Pages on every push to `main`
- 🌙 **Dark Mode** — follows the system preference, with a manual toggle
- 🖊 **Interactive Hero** — two whiteboards that mirror each other as you draw (simulated in the browser)
- 📄 **One Content File** — all resume content lives in `lib/resume.ts`
- ♿ **Accessible** — semantic HTML with proper ARIA attributes

---

## 🛠 Tech Stack

| Layer       | Technology                             |
| ----------- | -------------------------------------- |
| Framework   | Next.js 16 (App Router, Static Export) |
| Language    | TypeScript                             |
| Styling     | Tailwind CSS, Shadcn UI                |
| Icons       | Lucide React                           |
| Package Mgr | pnpm                                   |
| CI/CD       | GitHub Actions                         |
| Hosting     | GitHub Pages                           |

---

## 📁 Project Structure

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions CI/CD pipeline
├── app/
│   ├── layout.tsx            # Root layout & metadata
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/
│   ├── header.tsx            # Navigation, theme toggle, resume link
│   ├── hero.tsx              # Hero section
│   ├── sync-demo.tsx         # Interactive synced whiteboards
│   ├── results.tsx           # Key figures
│   ├── experience.tsx        # Work experience
│   ├── projects.tsx          # Projects
│   ├── skills.tsx            # Skills and education
│   └── contact.tsx           # Contact links and footer
├── lib/
│   └── resume.ts             # All page content (edit this first)
├── public/
│   ├── Rishav_Resume.pdf     # Downloadable resume
│   └── og-image.png          # Social share image
├── next.config.mjs           # Next.js config (static export)
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/rishav-Chatterjee/portfolio.git
cd portfolio

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production (outputs to ./out)
pnpm start      # Serve production build locally
pnpm lint       # Run ESLint
```

---

## 📦 Deployment

This portfolio uses **GitHub Actions** for automated deployment to **GitHub Pages**.

Every push to the `main` branch triggers the workflow:

```
push to main
    │
    ▼
┌─────────────────────────┐
│  Job: build             │
│  • Checkout repo        │
│  • Install pnpm         │
│  • Setup Node.js 20     │
│  • pnpm install         │
│  • pnpm build           │
│  • Upload ./out folder  │
└────────────┬────────────┘
             │ needs: build
             ▼
┌─────────────────────────┐
│  Job: deploy            │
│  • Deploy to GH Pages   │
│  • Output live URL      │
└─────────────────────────┘
```

### Manual Deployment

```bash
pnpm build
# The ./out directory is the deployable static site
```

### Environment Variables

| Variable        | Description         | Required |
| --------------- | ------------------- | -------- |
| `NEXT_PUBLIC_*` | Any public env vars | Optional |

---

## 🗂 Projects Showcased

### 🛒 Full-Stack E-Commerce Application

Product, account, cart, order, and checkout APIs on a modular NestJS backend, with JWT authentication and role-based access control.

- **Tech:** React · Redux · TypeScript · Tailwind CSS · Node.js · NestJS · Express.js

### 🖊 Real-Time Collaborative Canvas

Shared drawing application built on Excalidraw and WebSockets.

- **Tech:** Next.js · React · Redux Toolkit · WebSockets

### 💬 Plug-and-Play Comment Library

Reusable module with threaded comments and live updates, reducing update delays by 40%.

- **Tech:** Next.js · TypeScript · Redux Toolkit · WebSockets

---

## 📬 Contact

<div align="center">

| Platform       | Link                                                                           |
| -------------- | ------------------------------------------------------------------------------ |
| 📧 Email       | [iamrishav2606@gmail.com](mailto:iamrishav2606@gmail.com)                          |
| 💼 LinkedIn    | [linkedin.com/in/iamrishavchatterjee](https://www.linkedin.com/in/iamrishavchatterjee) |
| 🐦 X / Twitter | [@Rishav_Chatter](https://x.com/Rishav_Chatter)                          |
| 🐙 GitHub      | [github.com/rishav-Chatterjee](https://github.com/rishav-Chatterjee)           |

</div>

---

<div align="center">

**© 2026 Rishav Chatterjee. All rights reserved.**

_Built with Next.js · Deployed with GitHub Actions_

⭐ If you found this useful, consider giving the repo a star!

</div>
