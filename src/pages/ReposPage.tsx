import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ORG } from '../data/org';

export function ReposPage() {
  return (
    <>
      <section className="page-banner">
        <span className="section-index">Projects</span>
        <h1 className="page-title">Repositories</h1>
        <p className="page-lead">
          Public repositories hosted under OSCC where students can fork, pick up open
          issues, and send pull requests.
        </p>
      </section>

      <section className="sheet-section">
        <div className="ledger-head" aria-hidden="true">
          <span>No.</span>
          <span>Repository</span>
          <span>Stack</span>
          <span>Status</span>
          <span>Action</span>
        </div>

        <div className="ledger-empty">
          <div className="ledger-empty-num">00</div>
          <h2 className="ledger-empty-title">No repositories listed yet.</h2>
          <p className="ledger-empty-copy">
            Maintainers will add repositories here once they are ready for outside
            contributors.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <a
              href={ORG.proposeRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-raw btn-raw-crimson"
            >
              Propose a Repository
              <ArrowUpRight size={14} />
            </a>
            <Link to="/contribute" className="btn-raw">
              Contribution Guide
            </Link>
          </div>
        </div>
      </section>

      <section className="sheet-section">
        <div className="flush-2">
          <div className="flush-cell">
            <span className="section-index">Before listing</span>
            <h3 style={{ fontFamily: 'var(--font-subdisplay)', fontSize: '1.45rem', textTransform: 'uppercase' }}>
              What a repo needs
            </h3>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.75rem', fontSize: '0.95rem' }}>
              A working README with setup steps, an open-source license, branch
              protection on <code className="mono">main</code>, and a few starter issues.
            </p>
          </div>
          <div className="flush-cell" style={{ background: 'var(--paper)' }}>
            <span className="section-index">No filler</span>
            <h3 style={{ fontFamily: 'var(--font-subdisplay)', fontSize: '1.45rem', textTransform: 'uppercase' }}>
              Only real projects
            </h3>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.75rem', fontSize: '0.95rem' }}>
              We do not pad this page with demo templates or stale forks. It stays empty
              until real projects are published.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
