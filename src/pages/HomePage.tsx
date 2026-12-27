import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CounterNumber } from '../components/CounterNumber';
import { HeroCarousel } from '../components/HeroCarousel';
import { Reveal } from '../components/Reveal';
import { ORG } from '../data/org';

const WORKFLOW = [
  {
    num: '1',
    title: 'Join via Connect Bot',
    body: 'Open one invitation issue to get added to the OSCC GitHub organization with read-only base permissions.'
  },
  {
    num: '2',
    title: 'Fork and branch',
    body: 'Once repositories are published to the list, pick an open issue, fork to your account, and create a branch.'
  },
  {
    num: '3',
    title: 'Send a pull request',
    body: 'Open a PR describing what you changed. A maintainer reviews it before anything merges to main.'
  }
] as const;

export function HomePage() {
  return (
    <>
      <section className="hero-sheet">
        <div className="hero-meta-strip">
          <span>{ORG.name}</span>
          <span>Free open-source community · {ORG.locationLabel}</span>
        </div>

        <div className="hero-type-block hero-with-carousel">
          <HeroCarousel />
          <div className="hero-type-foreground">
            <h1 className="hero-monument">
              <span className="shutter-line">
                <span className="shutter-inner">ODISHA</span>
              </span>
              <br />
              <span className="shutter-line">
                <span className="shutter-inner shutter-delay-1">
                  <span className="outline">BUILD</span>{' '}
                  <span className="red">OPEN.</span>
                </span>
              </span>
            </h1>
          </div>
        </div>

        <div className="hero-split">
          <div className="hero-split-left">
            <p className="hero-editorial-lead">
              A free open-source community where students across{' '}
              <span className="serif-italic">all 30 districts of Odisha</span> build,
              review, and ship real software together.
            </p>
            <p className="hero-subcopy">
              No paid cohorts and no gatekeeping. Fork real projects, get straightforward
              pull request feedback, and learn how open-source teams work.
            </p>
            <div className="hero-cta-row">
              <Link to="/repos" className="btn-raw btn-raw-crimson">
                View Repositories
                <ArrowRight size={15} />
              </Link>
              <Link to="/contribute" className="btn-raw btn-raw-dark">
                How to Contribute
              </Link>
              <a
                href={ORG.connectInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-raw"
              >
                Request Invite
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="hero-split-right" aria-label="Organization summary">
            <div className="colophon-cell">
              <span className="colophon-k">Cost</span>
              <span className="colophon-v">Free and open</span>
            </div>
            <div className="colophon-cell">
              <span className="colophon-k">Access</span>
              <span className="colophon-v">Protected main branches</span>
            </div>
            <div className="colophon-cell">
              <span className="colophon-k">Reach</span>
              <span className="colophon-v">30 districts in Odisha</span>
            </div>
          </div>
        </div>
      </section>

      <div className="static-statement">
        <span>100% free &amp; open source</span>
        <span aria-hidden="true">·</span>
        <span>Built by students across Odisha</span>
        <span aria-hidden="true">·</span>
        <span>PR reviews on every change</span>
      </div>

      <section className="band-dark">
        <div className="stats-strip">
          <div className="stat-block">
            <CounterNumber target={0} className="stat-num red" />
            <div className="stat-label">Repos Listed</div>
          </div>
          <div className="stat-block">
            <CounterNumber target={30} className="stat-num" />
            <div className="stat-label">Odisha Districts</div>
          </div>
          <div className="stat-block">
            <CounterNumber target={6} className="stat-num" />
            <div className="stat-label">Contributors</div>
          </div>
        </div>

        <Reveal className="manifesto-row">
          <div className="manifesto-kicker">Why we exist</div>
          <p className="manifesto-copy">
            No fake metrics, no placeholder repos, no paid courses. Everything here is
            built in the open by students.
          </p>
        </Reveal>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Repositories</span>
            <h2 className="section-heading">Open projects</h2>
            <p className="section-lead">
              Repositories will show up here once maintainers approve and add them.
            </p>
          </div>
          <Link to="/repos" className="btn-raw btn-raw-sm">
            Go to Repos
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="ledger-head" aria-hidden="true">
          <span>No.</span>
          <span>Repository</span>
          <span>Stack</span>
          <span>Status</span>
          <span>Action</span>
        </div>

        <div className="ledger-empty">
          <div className="ledger-empty-num">00</div>
          <h3 className="ledger-empty-title">No repositories added yet.</h3>
          <p className="ledger-empty-copy">
            We keep this list empty until projects are ready for contributors. Have an
            unfinished repo that could use extra hands?
          </p>
          <a
            href={ORG.proposeRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-raw btn-raw-crimson btn-raw-sm"
          >
            Propose a Repository
            <ArrowUpRight size={13} />
          </a>
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Workflow</span>
            <h2 className="section-heading">How it works</h2>
          </div>
          <Link to="/contribute" className="btn-raw btn-raw-sm btn-raw-dark">
            Read PR Guide
            <ArrowRight size={13} />
          </Link>
        </div>

        <div>
          {WORKFLOW.map((step, i) => (
            <Reveal key={step.num} delay={i * 70} className="index-row">
              <div className="index-row-num">{step.num}</div>
              <div className="index-row-title">{step.title}</div>
              <div className="index-row-body">{step.body}</div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
