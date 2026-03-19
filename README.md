# ☁️ CloudOps Dashboard

A production-grade **React + Vite** microservices monitoring dashboard built to align with the **IBM Consulting Cloud FullStack** role.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite) ![Recharts](https://img.shields.io/badge/Recharts-2-22c55e)

## 🚀 Quick Start

```bash
# 1. Clone or download this repo
git clone https://github.com/YOUR_USERNAME/cloudops-dashboard.git
cd cloudops-dashboard

# 2. Install dependencies
npm install

# 3. Run locally
npm run dev
# → opens at http://localhost:5173
```

## 📦 Build & Deploy

### Option A — Vercel (easiest, free)
```bash
npm install -g vercel
vercel
```
Done — live URL in 30 seconds.

### Option B — Netlify
```bash
npm run build
# Drag the /dist folder to netlify.com/drop
```

### Option C — GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── UI.jsx            # Shared components (Card, Badge, StatusDot, etc.)
│   ├── Overview.jsx      # System overview, topology, live logs
│   ├── Services.jsx      # Microservices registry + API gateway table
│   ├── DevOps.jsx        # CI/CD pipeline, K8s pods, compliance
│   └── Architecture.jsx  # Tech stack + design patterns
├── data/
│   └── mockData.js       # All service, API, deployment mock data
├── hooks/
│   └── useLiveMetrics.js # React hooks for real-time metric simulation
├── App.jsx               # Root layout + tab navigation
├── main.jsx              # React entry point
└── index.css             # Global CSS variables + animations
```

---

## 🎯 IBM Consulting JD Alignment

| JD Requirement | Dashboard Feature |
|---|---|
| React / Angular / CSS3 / HTML5 | React 18 SPA, custom CSS with variables |
| Java / Spring / Microservices | 13 microservices modeled with health, latency, replicas |
| APIGEE / API Connect | API Gateway endpoint table (error rates, RPM, latency) |
| REST / SOA | REST endpoint monitoring per service |
| NoSQL / RDBMS | MongoDB + PostgreSQL shown in topology |
| DevOps CI/CD | Visual pipeline (commit → test → Docker → SAST → deploy) |
| Kubernetes / OpenShift | K8s pod health grid (running/total, CPU, memory) |
| Hybrid / Multi-Cloud | 3 cloud regions (IBM Cloud + AWS + Azure + GCP) |
| DoD Secret Clearance | STIG, NIST 800-171, FedRAMP compliance cards |
| Uptime / Access / Control | Live metrics, status dots, live log terminal |

---

## ✨ Features

- **Live metrics** — RPS and latency counters tick in real time via React hooks
- **Clickable service cards** — opens a detail modal with sparkline graph
- **Filter by status** — filter services by healthy / warning / critical
- **CI/CD pipeline visualizer** — animated step-by-step pipeline
- **Interactive architecture cards** — click to expand tech stack per layer
- **Recharts area chart** — 12-hour request volume with error overlay
- **Microservices topology** — animated SVG flow diagram
- **Live log terminal** — auto-appends new log entries every 3.5 seconds

---

## 🛠️ Tech Used

`React 18` · `Vite 5` · `Recharts` · `CSS Custom Properties` · `Space Mono` · `DM Sans`
