<div align="center">

# 🚀 Rishav Chatterjee — Developer Portfolio

**Full-Stack Developer · MERN Specialist · 6+ Years of Experience**

_Crafting reliable, high-performance web applications_

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Deployed on GitHub Pages](https://img.shields.io/badge/Deployed-GitHub_Pages-222?style=flat-square&logo=github)](https://rishav-chatterjee.github.io)

[![Portfolio Preview](https://raw.githubusercontent.com/rishav-Chatterjee/portfolio/main/public/preview.png)](https://rishav-chatterjee.github.io)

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

This is the source code for my personal developer portfolio — a fast, responsive, single-page application built with **Next.js 15** and deployed via **GitHub Actions** to **GitHub Pages**.

The portfolio highlights my experience as a Full-Stack MERN Developer at **DigiAIR Technologies & Analytics Pvt. Ltd.**, my technical skills, featured projects, and ways to get in touch.

---

## ✨ Features

- ⚡ **Static Export** — blazing-fast load times via Next.js `output: 'export'`
- 📱 **Fully Responsive** — works seamlessly on mobile, tablet, and desktop
- 🎨 **Modern UI** — clean design with Tailwind CSS and Shadcn UI components
- 🤖 **CI/CD Pipeline** — auto-deploys to GitHub Pages on every push to `main`
- 🌙 **Dark Mode Ready** — system-preference-aware theming
- 📬 **Contact Form** — integrated email contact via EmailJS or similar
- ♿ **Accessible** — semantic HTML with proper ARIA attributes

---

## 🛠 Tech Stack

| Layer       | Technology                             |
| ----------- | -------------------------------------- |
| Framework   | Next.js 15 (App Router, Static Export) |
| Language    | TypeScript                             |
| Styling     | Tailwind CSS, Shadcn UI                |
| Animations  | Framer Motion / CSS transitions        |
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
│   ├── Hero.tsx              # Hero section
│   ├── About.tsx             # About & skills section
│   ├── Experience.tsx        # Work experience timeline
│   ├── Projects.tsx          # Featured projects grid
│   └── Contact.tsx           # Contact form & links
├── public/
│   ├── .nojekyll             # Required for GitHub Pages + Next.js
│   └── preview.png           # OG image / README preview
├── next.config.mjs           # Next.js config (static export)
├── tailwind.config.ts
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

### 🖊 Excalidraw Canvas Application

Real-time collaborative drawing application enabling multiple users to draw simultaneously with smooth syncing.

- **Tech:** Next.js · React · Redux Toolkit · WebSockets
- Scalable Redux architecture for canvas state management
- Reduced data-loss issues by ~30%
- Real-time collaboration with efficient state syncing

---

### 💬 Comment Library Module

Reusable, plug-and-play comment module supporting threaded comments and real-time updates across projects.

- **Tech:** Next.js · TypeScript · Redux Toolkit · WebSockets
- WebSocket-based live commenting, reducing delays by 40%
- Modular API design improving integration time by 25%

---

### 📹 Video Call Application

Secure video calling system with authentication, meeting rooms, and comprehensive participant controls.

- **Tech:** Jitsi · Next.js · React · Redux
- Secure video calling with Jitsi SDK integration
- 20% improvement in call stability and UI responsiveness

---

## 📬 Contact

<div align="center">

| Platform       | Link                                                                           |
| -------------- | ------------------------------------------------------------------------------ |
| 📧 Email       | [rishav.chat@gmail.com](mailto:rishav.chat@gmail.com)                          |
| 💼 LinkedIn    | [linkedin.com/in/rishav-chatterjee](https://linkedin.com/in/rishav-chatterjee) |
| 🐦 X / Twitter | [@twitter_Chatterji](https://x.com/twitter_Chatterji)                          |
| 🐙 GitHub      | [github.com/rishav-Chatterjee](https://github.com/rishav-Chatterjee)           |

</div>

---

<div align="center">

**© 2024 Rishav Chatterjee. All rights reserved.**

_Built with Next.js · Deployed with GitHub Actions_

⭐ If you found this useful, consider giving the repo a star!

</div>
