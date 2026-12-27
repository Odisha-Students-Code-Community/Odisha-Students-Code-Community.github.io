# Contributing to Odisha Students Code Community

Thank you for helping improve the OSCC website and community spaces. Whether you are fixing a typo, refining mobile spacing, or building a new page section, pull requests are welcome.

By participating, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Ways to Contribute

- **UI & Responsive Fixes:** Improve spacing, accessibility, Light/Dark contrast, or mobile layouts.
- **Documentation:** Clarify setup instructions, fix broken links, or improve onboarding guides.
- **Bug Reports:** Open an issue with clear steps to reproduce and screenshots if visual.
- **Project Proposals:** Propose an unfinished open-source project using the `project_proposal.yml` issue template.

---

## Pull Request Workflow

1. **Find or open an issue.** Comment on an existing issue before starting so contributors do not duplicate work.
2. **Fork the repository.** Create a copy under your GitHub account.
3. **Clone your fork locally:**
   ```bash
   git clone https://github.com/<YOUR_USERNAME>/Odisha-Students-Code-Community.github.io.git
   cd Odisha-Students-Code-Community.github.io
   ```
4. **Create a focused branch.** Direct pushes to `main` are protected:
   ```bash
   git checkout -b feat/short-description
   # or
   git checkout -b fix/short-description
   ```
5. **Install, run, and verify locally:**
   ```bash
   npm install
   npm run dev
   npm run build
   ```
   Confirm there are zero TypeScript/build errors, zero console errors, and clean layouts on both desktop and mobile in Light and Dark mode.
6. **Commit using Conventional Commits:**
   ```bash
   git commit -m "fix(mobile): tighten spacing on district grid"
   ```
   Prefixes: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`.
7. **Push and open a pull request:**
   ```bash
   git push origin feat/short-description
   ```
   Reference the related issue (for example, `Closes #12`) and attach screenshots for visual changes.

---

## Review Process

Every pull request requires at least one approving maintainer review before merging into `main`. Reviews focus on clarity, accessibility, and keeping the codebase lean.
