<div align="center">

<img src="public/oscc-logo.png" alt="Odisha Students Code Community Logo" width="110" height="110"/>

# Odisha Students Code Community

### Official Web Platform

<p align="center">
  <b>Open Source. Built by Students. Across All 30 Districts.</b><br/>
  A free, public open-source community connecting student builders across Odisha.<br/>
  <i>Built with Vite, React 19, TypeScript, and a Swiss-Industrial Broadsheet design system.</i>
</p>

<p align="center">
  <a href="https://github.com/Odisha-Students-Code-Community/Odisha-Students-Code-Community.github.io/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/Odisha-Students-Code-Community/Odisha-Students-Code-Community.github.io/deploy.yml?style=for-the-badge&label=DEPLOY&logo=githubactions&logoColor=white" alt="Deploy Status"/>
  </a>
  <img src="https://img.shields.io/badge/LICENSE-MIT-0B0B0B?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="MIT License"/>
  <a href="https://odisha-students-code-community.github.io/">
    <img src="https://img.shields.io/badge/SITE-LIVE-D92020?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Site"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/REACT-19-0B0B0B?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19"/>
  <img src="https://img.shields.io/badge/TYPESCRIPT-5.x-0B0B0B?style=for-the-badge&logo=typescript&logoColor=3178C6" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/VITE-6-0B0B0B?style=for-the-badge&logo=vite&logoColor=646CFF" alt="Vite 6"/>
</p>

<a href="https://odisha-students-code-community.github.io/">
  <img src="https://img.shields.io/badge/VISIT_SITE-OSCC_ODISHA-D92020?style=for-the-badge&logoColor=white" alt="Visit OSCC Website"/>
</a>

</div>

---

## Overview

**Odisha Students Code Community (OSCC)** ([odisha-students-code-community.github.io](https://odisha-students-code-community.github.io/)) is the community's official website, designed with a **Swiss-Industrial Broadsheet** aesthetic (concrete paper `#ECEAE4`, deep carbon ink `#0B0B0B`, signal crimson `#D92020`, exposed hairline rules, and full Light & Dark mode).

<div align="center">
  <img src="public/og-image.png" alt="Odisha Students Code Community Banner" width="100%"/>
</div>

---

## Architecture & Pages

| **Pages** | **Design & UX** | **Community & Governance** |
| :--- | :--- | :--- |
| **`/` (`HomePage`)**: Hero carousel, org stats, manifesto, empty repo ledger preview, workflow. | **Broadsheet Grid**: Left vertical spine rail (desktop), sticky bottom dock (mobile), exposed `1px` rules. | **Free & Open**: 100% free access, no paid cohorts or paywalls. |
| **`/repos` (`ReposPage`)**: Clean empty ledger awaiting curated repositories. | **Light & Dark Mode**: Persisted in `localStorage`, respects `prefers-color-scheme`. | **Safe Defaults**: Read-only base permissions and protected `main` branches. |
| **`/contribute` (`ContributePage`)**: 6-step PR guide with copyable git commands & proposal criteria. | **Typography**: `Unbounded`, `Syne`, `Instrument Serif`, `Inter`, and `IBM Plex Mono`. | **30 Districts**: Open to students from every district in Odisha. |
| **`/community` & `/events`**: Values, Connect Bot flow, 4 teams, district matrix, honest empty events ledger. | **Quick Search (`Ctrl+K`)**: Keyboard-navigable jump palette for pages and actions. | **Code of Conduct**: Contributor Covenant v2.1 across all channels. |

---

## Quick Start

```bash
git clone https://github.com/Odisha-Students-Code-Community/Odisha-Students-Code-Community.github.io.git
cd Odisha-Students-Code-Community.github.io
npm install
npm run dev       # Start local dev server
npm run build     # Type-check and build production bundle
npm run preview   # Preview production build
```

---

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which compiles the Vite bundle into `dist/` and deploys to GitHub Pages via `actions/deploy-pages`.

> Ensure GitHub Pages **Build and deployment** source is set to **GitHub Actions** in repository settings.

---

## Contributing & Conduct

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request and follow our [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) across all OSCC spaces.

---

## License

MIT — © 2026 Odisha Students Code Community
