import { ArrowUpRight } from 'lucide-react';
import { CopyCommand } from '../components/CopyCommand';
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

export function ContributePage() {
  return (
    <>
      <section className="page-banner">
        <span className="section-index">Contributor guide</span>
        <h1 className="page-title">Contribute</h1>
        <p className="page-lead">
          Six straightforward steps from finding an issue to getting your pull request
          merged.
        </p>
      </section>

      <section className="sheet-section">
        {PR_STEPS.map((step) => (
          <div key={step.num} className="index-row">
            <div className="index-row-num">{step.num}</div>
            <div className="index-row-title">{step.title}</div>
            <div className="index-row-body">
              <p>{step.body}</p>
              {step.cmd && <CopyCommand command={step.cmd} />}
            </div>
          </div>
        ))}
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

          <div className="flush-cell" style={{ background: 'var(--band-bg)', color: 'var(--band-fg)' }}>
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
