# Aakash Kumar Gupta — Production Engineering Portfolio & CMS Platform

A full-stack interactive software engineering portfolio and headless CMS platform built with **React 18, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, Three.js (`@react-three/fiber`), Node.js, Express, Prisma, PostgreSQL, JWT, and Cloudinary**.

---

## Architecture Overview

- **`frontend/`** — Vite + React + TypeScript SPA featuring:
  - Precision Dark/Light design system (`Obsidian Studio` palette, Glassmorphism, Aurora Mesh, Noise texture, interactive spotlight)
  - 3D WebGL lattice backdrop (`HeroScene3D` lazy-loaded with ErrorBoundary)
  - Interactive Sports Booking Flagship simulation right in the Hero device mockup
  - Visual Career Journey & Interactive Skills Bento Grid (custom micro-animations instead of progress bars)
  - Apple-style expanding Engineering Timeline & Interactive System Architecture Data-Flow Diagram
  - Engineering Case Study Modal (Overview, Problem/Solution, Architecture, Contributions, Challenges, Lessons, Gallery/Video)
  - Live GitHub Telemetry & Engineering Notes
  - Code-split JWT Admin CMS (`/admin`)
- **`backend/`** — Express + TypeScript + Prisma ORM + PostgreSQL API:
  - JWT Authentication (`/api/admin/login`)
  - Full CRUD for Projects, Experiences, Blog Notes, Contact Inbox, and Resume PDF
  - Cloudinary image/video uploads (with automatic local `/uploads` fallback when Cloudinary env vars are empty)
  - Automatic PostgreSQL connection via Prisma ORM (with resilient local JSON persistence fallback if DB credentials are not yet configured)
  - Live GitHub API proxy with 10-minute TTL cache & built-in PDF resume generator fallback

---

## Quick Start

1. **Install all dependencies**
   ```bash
   npm run install:all
   ```

2. **Configure environment (`backend/.env`)**
   Update `DATABASE_URL` with your PostgreSQL credentials (and optionally Cloudinary keys):
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/portfolio_db?schema=public"
   ```

3. **Generate Prisma Client, Push Schema & Seed**
   ```bash
   npm run prisma:generate
   npm run prisma:push
   npm run prisma:seed
   ```

4. **Run Frontend + Backend concurrently**
   ```bash
   npm run dev
   ```
   - Portfolio: `http://localhost:5173`
   - Admin CMS: `http://localhost:5173/admin`
   - Backend API: `http://localhost:5000/api/health`
