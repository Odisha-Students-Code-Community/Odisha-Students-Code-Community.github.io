import { ArrowUpRight } from 'lucide-react';
import { CopyCommand } from '../components/CopyCommand';
import { Reveal } from '../components/Reveal';
import { ORG } from '../data/org';

const PR_STEPS = [
  {
    num: '1',
    title: 'Claim an open issue',
    body: 'Comment on an issue before you start so two people do not build the same fix.',
    cmd: null
  },
  {
    num: '2',
    title: 'Fork and clone',
    body: 'Fork the repository to your GitHub account, then clone your fork locally.',
    cmd: 'git clone https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git'
  },
  {
    num: '3',
    title: 'Create a branch',
    body: 'Direct pushes to main are blocked. Put each change on its own branch.',
    cmd: 'git checkout -b feat/short-description'
  },
  {
    num: '4',
    title: 'Test your changes',
    body: 'Run the build or tests locally and check your diff before committing.',
    cmd: 'git status && git diff'
  },
  {
    num: '5',
    title: 'Write a clear commit',
    body: 'Use a short prefix like feat:, fix:, docs:, style:, or refactor:.',
    cmd: 'git commit -m "feat: describe your change"'
  },
  {
    num: '6',
    title: 'Push and open a PR',
    body: 'Push to your fork and open a pull request linking the issue (e.g. Closes #12).',
    cmd: 'git push origin feat/short-description'
  }
] as const;

const NON_CODE = [
  {
    title: 'Bug reports',
    body: 'Spotted a broken link, layout overlap, or contrast problem? File a clean issue with screenshots and steps to reproduce.'
  },
  {
    title: 'Documentation',
    body: 'Tighten confusing README steps, add troubleshooting tips, or fix typos so future contributors move faster.'
  },
  {
    title: 'Design & accessibility',
    body: 'Test keyboard navigation, screen reader labels, Light/Dark readability, and mobile touch targets.'
  },
  {
    title: 'Peer reviews',
    body: 'Help test other contributors’ pull requests locally and leave kind, specific feedback.'
  }
] as const;

const COMMITS = [
  { prefix: 'feat:', example: 'feat(events): add search box above filter bar', use: 'A new feature or user-facing addition.' },
  { prefix: 'fix:', example: 'fix(mobile): prevent horizontal overflow on small screens', use: 'A bug fix or visual correction.' },
  { prefix: 'docs:', example: 'docs(readme): clarify local setup commands', use: 'Documentation-only changes.' },
  { prefix: 'style:', example: 'style(css): tighten spacing on section headings', use: 'Formatting or styling tweaks with no logic change.' },
  { prefix: 'refactor:', example: 'refactor(nav): simplify route list structure', use: 'Internal code cleanup without behavior change.' },
  { prefix: 'chore:', example: 'chore(deps): bump patch dependency versions', use: 'Build config, tooling, or maintenance updates.' }
] as const;

export function ContributePage() {
  return (
    <>
      <section className="page-banner">
        <span className="section-index">Contributor guide</span>
        <h1 className="page-title">Contribute</h1>
        <p className="page-lead">
          Six straightforward steps from finding an issue to getting your pull request
          merged, plus everything beginners need to feel confident.
        </p>
      </section>

      <section className="sheet-section">
        {PR_STEPS.map((step, i) => (
          <Reveal key={step.num} delay={i * 40} className="index-row">
            <div className="index-row-num">{step.num}</div>
            <div className="index-row-title">{step.title}</div>
            <div className="index-row-body">
              <p>{step.body}</p>
              {step.cmd && <CopyCommand command={step.cmd} />}
            </div>
          </Reveal>
        ))}
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Beyond code</span>
            <h2 className="section-heading">Other ways to help</h2>
            <p className="section-lead">
              You do not have to ship a giant feature to make a real difference.
            </p>
          </div>
        </div>
        <div className="flush-2">
          {NON_CODE.map((item) => (
            <div key={item.title} className="flush-cell">
              <h3 className="card-subdisplay">{item.title}</h3>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.6rem', fontSize: '0.95rem' }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section" style={{ background: 'var(--paper)' }}>
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Conventions</span>
            <h2 className="section-heading">Commit cheat sheet</h2>
            <p className="section-lead">
              Clear commit messages make reviews faster for everyone.
            </p>
          </div>
        </div>
        <div className="flush-2">
          {COMMITS.map((c) => (
            <div key={c.prefix} className="flush-cell">
              <div className="mono" style={{ color: 'var(--crimson)', fontWeight: 600, fontSize: '0.92rem' }}>
                {c.prefix}
              </div>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.35rem', fontSize: '0.9rem' }}>
                {c.use}
              </p>
              <code
                className="mono"
                style={{
                  display: 'block',
                  marginTop: '0.65rem',
                  fontSize: '0.78rem',
                  color: 'var(--carbon)',
                  padding: '0.45rem 0.6rem',
                  background: 'var(--concrete)',
                  border: 'var(--rule-hair)'
                }}
              >
                {c.example}
              </code>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <div className="flush-2">
          <div className="flush-cell">
            <span className="section-index">Propose a repo</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
              Share an unfinished project
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.85rem', fontSize: '0.96rem' }}>
              Have a tool or prototype that needs more contributors? Before opening a
              proposal, make sure it has:
            </p>
            <ul className="raw-checklist">
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>A clear note on what works today and what is unfinished.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>A README with exact local setup instructions.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>Two or three small issues ready for new contributors.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>An open-source license (MIT, Apache-2.0, or GPL).</span>
              </li>
            </ul>
            <div style={{ marginTop: '1.75rem' }}>
              <a
                href={ORG.proposeRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-raw btn-raw-crimson"
              >
                Open Proposal Form
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="flush-cell" style={{ background: 'var(--band-bg)', color: 'var(--band-fg)', padding: 'clamp(2rem, 4vw, 3rem)' }}>
            <span className="section-index">Branch rules</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', color: 'var(--band-fg)' }}>
              Review standards
            </h2>
            <p style={{ color: 'var(--band-muted)', marginTop: '0.85rem', fontSize: '0.96rem' }}>
              Every OSCC repository protects <code className="mono">main</code>:
            </p>
            <ul className="raw-checklist" style={{ color: 'var(--band-fg)' }}>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>At least one maintainer approval required before merge.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>Force pushes and branch deletions are disabled.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>Keep pull requests focused on one issue at a time.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>Follow our Code of Conduct in reviews and discussions.</span>
              </li>
            </ul>
            <div style={{ marginTop: '1.75rem' }}>
              <a
                href={ORG.codeOfConductUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-raw btn-raw-invert"
              >
                Code of Conduct
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
