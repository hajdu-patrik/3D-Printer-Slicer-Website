# 3D Printer Slicer API's Website

![3D Printer Slicer API logo](https://github.com/user-attachments/assets/61739b97-e3ab-4335-a127-5a1370111a5a)

![Next.js](https://img.shields.io/badge/Frontend-Next.js_16.5.3-000000?style=flat&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-7.1.2-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/UI-TailwindCSS_4.3.5-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Routing](https://img.shields.io/badge/Routing-App_Router-111827?style=flat)
![Bundler](https://img.shields.io/badge/Bundler-Turbopack-FF6A00?style=flat)
![Status](https://img.shields.io/badge/Status-Production_UI-success?style=flat)
![License](https://img.shields.io/badge/License-Proprietary-red?style=flat)

Modern, production-ready Next.js landing page for the **3D Printer Slicer API**.

This repository contains the frontend layer: it presents the platform’s capabilities, delivers focused UX around the API, and provides direct access to backend documentation.

---

## 🔗 Backend API Integration

This frontend acts as the presentation and communication layer for the 3D Printer Slicer API.

- API repository: https://github.com/hajdu-patrik/3D-Printer-Slicer-API
- Swagger docs (when the API is running): http://localhost:3000/docs

---

## 📦 Deployment

This project is configured for automated deployment via **Vercel**.
Any push to the `main` branch automatically triggers a new build and deployment.

| Environment | Status |
| :--- | :--- |
| **Production** | [![Vercel App](https://img.shields.io/badge/Visit-Live_App-success?style=for-the-badge&logo=vercel)](https://3d-printer-slicer-website.vercel.app) |

---

## 🧪 Development

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Development server on http://localhost:3002 |
| `npm run typecheck` | Type check |
| `npm test` | Unit tests |
| `npm run test:e2e` | Builds the site and tests it in Chromium (once before: `npx playwright install chromium`) |

---

## 📚 Documentation

The website header links directly to the API documentation repository:

- Documentation repo: https://github.com/hajdu-patrik/3D-Printer-Slicer-API/

---

## 📄 License

Copyright (c) Hajdú Patrik Zsolt. All rights reserved.

Proprietary, commissioned work published for demonstration and portfolio purposes only. No rights to use, copy, modify or distribute it are granted. See [LICENSE.md](LICENSE.md) for the full terms.
