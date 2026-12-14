<div align="center">

<img src="https://raw.githubusercontent.com/smooth-glitch/agile-saas/main/public/assets/Axpert.png" alt="Agile Labs — Axpert" width="320"/>

# Axpert

**Build enterprise apps up to 50% faster.**<br/>
India's first US-patented, low-code platform — trusted by governments, hospitals, and banks across 30+ countries.

The marketing site and application shell for **Axpert**, built as a full-stack [Wasp](https://wasp.sh) app on top of the [Open SaaS](https://opensaas.sh) boilerplate.

</div>

<p align="center">
  <img src="https://img.shields.io/badge/Wasp-^0.25.0-663399?style=for-the-badge" alt="Wasp"/>
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19"/>
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma"/>
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js"/>
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
</p>

---

## 🧭 What this is

This repository is the public face of **Axpert** — Agile Labs' low-code platform for building enterprise applications without writing code. It's not just a static landing page: it's a complete Wasp application that pairs a highly custom, interaction-heavy marketing site with a batteries-included SaaS backend (auth, billing, admin, file storage) that's ready to be extended into a real product surface.

Under the hood it's the [Open SaaS](https://opensaas.sh) template — React + Node.js + Prisma, orchestrated by [Wasp](https://wasp.sh) — reshaped into Axpert's own design system, copy, and product story.

---

## ✨ Highlights

- 🌍 **A 3D deployment globe you can actually drag** — a hand-rolled, `InstancedMesh`-based Three.js globe built from real coastline data, with live pins for every country Axpert ships to.
- 🧩 **"One platform, every application model"** — an animated bento grid that opens into full case-study dialogs for Workflows, Data modeling, Access controls, and Industry coverage.
- 🔌 **A wired-diagram "connect anything" visualization** — ERPs, CRMs, legacy billing, and booking systems animate into an Axpert hub, with hand-drawn circuit-style connector paths measured live from the DOM.
- 🏢 **Six dedicated solution pages** — Enterprise, Startups, Healthcare, Government & Defence, Workforce & People Services, plus a reusable template covering Pharmaceuticals, Retail & Distribution, Banking, and more.
- 📚 **A full self-hosted Developer Guide** — dozens of prerendered how-to articles covering forms, fields, workflows (PEG), rules, scripting, and data integration, organized into a browsable, searchable knowledge base.
- ⚙️ **A production-grade SaaS backend, not a mockup** — real auth, real subscriptions, real file storage, and a real admin dashboard, all wired through Wasp so the marketing site and the product share one codebase.

---

## 🚀 Product features

<table>
<tr>
<td width="50%" valign="top">

**Automate workflows end-to-end**
Model multi-step approvals and business rules visually, then let Axpert's Process Engine (PEG) run them — audit trail included, no scripting required for standard chains.

**Model data your way**
Define transaction structures (Tstructs) and fields once; Axpert generates the backing tables, validation, and APIs. Move data between structures with Genmaps and MDmaps.

</td>
<td width="50%" valign="top">

**Granular access, built in**
Role- and responsibility-based access control down to the field level, enforced identically across web, desktop, and mobile.

**Built for every industry**
The same low-code building blocks power hospital networks, government e-services, pharmaceutical distribution, and banking compliance — deployed on-premise, private cloud, or AgileCloud.

</td>
</tr>
</table>

---

## 🖼️ Screenshots

### Platform overview
The Axpert workspace — View / Edit / Create / Ask AI — paired with a live sales dashboard, an AI-assisted "afternoon check-in," and the ERP module rail on the right.

<p align="center">
  <img src="https://raw.githubusercontent.com/smooth-glitch/agile-saas/main/public/assets/header-image.jpg" alt="Axpert platform overview" width="800"/>
</p>

---

### Configuration Studio — visual workflow builder
Design approval chains and process definitions with a point-and-click editor — no code required.

<p align="center">
  <img src="https://raw.githubusercontent.com/smooth-glitch/agile-saas/main/public/assets/workflow-automation-card.png" alt="Axpert Configuration Studio process definition editor" width="800"/>
</p>

---

### Tstruct Visualizer — model data by dragging fields
Every field type an enterprise app needs — text, currency, geolocation, tables, and more — dropped straight into a data structure.

<p align="center">
  <img src="https://raw.githubusercontent.com/smooth-glitch/agile-saas/main/public/assets/visual-app-builder.png" alt="Axpert Tstruct Visualizer" width="800"/>
</p>

---

### Role-based access control
Assign roles, responsibilities, and portal access per user, with every login and permission change tracked centrally.

<p align="center">
  <img src="https://raw.githubusercontent.com/smooth-glitch/agile-saas/main/public/assets/rbac.png" alt="Axpert Configuration Studio user access control" width="800"/>
</p>

---

### Live dashboards, on real transactional data
Charts, filters, and record grids driven straight off the ERP data model — not a static report.

<p align="center">
  <img src="https://raw.githubusercontent.com/smooth-glitch/agile-saas/main/public/assets/real-time-insights-card.png" alt="Axpert real-time sales dashboard" width="800"/>
</p>

---

## 🏢 Solutions covered

| Page | Focus |
|---|---|
| **Enterprise** | Security, compliance, and workflow automation at scale for governments, hospitals, and banks |
| **Startups** | Production-ready application scaffolds, quickstart programs, and partner support |
| **Healthcare** | Multi-site patient records and hospital operations with role-based access from day one |
| **Government & Defence** | Secure, audit-ready citizen services and public-sector workflows |
| **Workforce & People Services** | Payroll, attendance, and workforce operations across thousands of employees |
| **Industry template** | Reusable page powering Pharmaceuticals, Retail & Distribution, Banking & Financial Services, and more |

---

## 🧑‍💻 Tech stack

**Framework** — [Wasp](https://wasp.sh) (declarative full-stack config in `main.wasp.ts`, generating the Node.js server, Vite client, and Prisma layer)

**Frontend** — React 19 · TypeScript · Tailwind CSS v4 · Radix UI primitives · `react-hook-form` + `zod`

**Visual/motion layer** — Three.js (WebGL globe) · `d3-geo` + `topojson-client` (real coastline projection) · ApexCharts · `p5` · Vanta backgrounds

**Backend** — Node.js · Prisma ORM · PostgreSQL

**Platform services** — Auth (email/password + Google OAuth) · Payments (Stripe / Lemon Squeezy / Polar) · File uploads (AWS S3) · Transactional email (SMTP/SendGrid) · Analytics (Plausible/Google Analytics) · Admin dashboard · OpenAI-backed demo app

**Deployment** — Docker (server) targeting Render, with the Vite client built and hosted as a static site

---

## 📁 Project structure

```
agile-saas/
├─ main.wasp.ts              # App config: routes, auth, db, email, prerendering
├─ schema.prisma             # Data model (User, Task, File, DailyStats, ...)
├─ src/
│  ├─ landing-page/
│  │  ├─ LandingPage.tsx     # Hero, ModularSolutions, Stats, Testimonials, FAQ...
│  │  ├─ components/         # Bento cards, 3D globe, backbone viz, dialogs
│  │  ├─ solutions/          # Enterprise, Startup, Healthcare, Gov, Workforce
│  │  │  └─ industries/      # Reusable industry-solution template
│  │  └─ developer-guide/    # Self-hosted docs content + article pages
│  ├─ auth/                  # Email/password + Google OAuth
│  ├─ payment/                # Stripe / Lemon Squeezy / Polar integration
│  ├─ file-upload/           # S3-backed uploads
│  ├─ admin/                 # Admin dashboards & layout
│  ├─ demo-ai-app/           # OpenAI-powered example feature
│  ├─ analytics/             # Plausible / Google Analytics wiring
│  └─ server/                # Email sender, db seeds, scripts
└─ public/assets/            # Images, product videos, flags, logos
```

---

## 🛠️ Getting started

### 1. Prerequisites

Install the [Wasp CLI](https://wasp.sh/docs/quick-start):

```bash
curl -sSL https://get.wasp.sh/installer.sh | sh
```

### 2. Clone the repository

```bash
git clone https://github.com/smooth-glitch/agile-saas.git
cd agile-saas
```

### 3. Configure environment variables

Copy the example env files and fill in the values you need:

```bash
cp .env.client.example .env.client
cp .env.server.example .env.server
```

Only `ADMIN_EMAILS` is required to get a working dev environment — Stripe, Lemon Squeezy, Polar, S3, OpenAI, and analytics are all optional integrations validated but not enforced at boot.

### 4. Start the database

```bash
wasp start db
```

Leave this running in its own terminal — Wasp spins up a local Postgres instance via Docker for you.

### 5. Migrate and run

```bash
wasp db migrate-dev   # first run, or after editing schema.prisma
wasp start
```

Then visit **[http://localhost:3000](http://localhost:3000)**.

### Optional: seed sample data

```bash
wasp db seed
```

---

## 🚢 Deployment

The included `Dockerfile` builds **only the server** — it runs `wasp build` inside a build stage, then mirrors Wasp's own production Dockerfile so the final image ships just the compiled server bundle. It's configured for [Render](https://render.com), but works on any Docker host.

The client (`.wasp/out/web-app`) is a plain Vite build meant to be deployed separately as a static site (Vercel, Netlify, Render static sites, etc.).

```bash
docker build -t axpert-server .
docker run -p 3001:3001 --env-file .env.server axpert-server
```

---

## 📜 License

This project builds on the [Open SaaS](https://github.com/wasp-lang/open-saas) template (MIT). All Axpert-specific branding, copy, and product content are © Agile Labs.

---

<p align="center">Built with 🧡 by <b>Agile Labs</b> — Smart Software. Intelligent Data.</p>
