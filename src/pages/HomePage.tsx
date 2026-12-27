import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CounterNumber } from '../components/CounterNumber';
import { FaqSection, type FaqItem } from '../components/FaqSection';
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

const TRACKS = [
  {
    title: 'Frontend & UI',
    body: 'Build clean, responsive pages, fix layout bugs, improve accessibility, and tune Light/Dark contrast across desktop and mobile.'
  },
  {
    title: 'Backend & APIs',
    body: 'Write REST endpoints, clean up schemas, handle edge cases, and improve reliability on student-led tools and community services.'
  },
  {
    title: 'Documentation & Guides',
    body: 'Write setup steps that actually work, fix unclear explanations, and help newcomers ship their first pull request without getting stuck.'
  },
  {
    title: 'Automation & CI',
    body: 'Maintain GitHub Actions workflows, issue templates, PR checks, and onboarding bots that keep the organization smooth.'
  }
] as const;

const AUDIENCE = [
  {
    num: '1',
    title: 'First-time contributors',
    body: 'Never opened a pull request before? Start with small docs fixes, layout tweaks, or well-scoped starter issues with patient reviews.'
  },
  {
    num: '2',
    title: 'Builders with half-done ideas',
    body: 'Got an unfinished tool or campus utility collecting dust? Propose it so other students can help scope, test, and ship it.'
  },
  {
    num: '3',
    title: 'Campus leads across Odisha',
    body: 'Want to organize a small Git & PR sprint at your college in Cuttack, Sambalpur, Berhampur, or any other district? Join us.'
  }
] as const;

const HOME_FAQS: FaqItem[] = [
  {
    q: 'Is OSCC completely free?',
    a: 'Yes. Every repository, review cycle, guide, and community event stays free. We do not run paid cohorts or allow paid course promotions.'
  },
  {
    q: 'Do I need to be good at Git before joining?',
    a: 'No. If you know how to fork a repo and edit a file, that is enough to start. Our Contribute guide walks through cloning, branching, and opening a pull request step by step.'
  },
  {
    q: 'Why are no repositories listed right now?',
    a: 'We keep the Repos page clean instead of filling it with placeholder projects or stale forks. Real repositories will be published as soon as they are scoped and ready for outside contributors.'
  },
  {
    q: 'Do I have to study in Bhubaneswar to join?',
    a: 'Not at all. OSCC is open to students across all 30 districts of Odisha. Most collaboration happens asynchronously on GitHub.'
  },
  {
    q: 'How do I propose an unfinished project?',
    a: 'Open a project proposal issue with what already works, how to run it locally, and a few starter tasks. Maintainers review proposals and help prepare them for contributors.'
  }
];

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
        <div className="flush-2">
          <Reveal className="flush-cell">
            <span className="section-index">About OSCC</span>
            <p className="hero-editorial-lead" style={{ maxWidth: '24ch' }}>
              Most student coding groups stop at <span className="serif-italic">talk.</span>{' '}
              We focus on working software and real pull requests.
            </p>
          </Reveal>
          <Reveal delay={80} className="flush-cell" style={{ background: 'var(--paper)' }}>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.98rem', lineHeight: 1.72 }}>
              Learning Git from a tutorial feels very different from reading someone else’s
              codebase, fixing a real issue, and responding to review comments.
            </p>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.98rem', lineHeight: 1.72, marginTop: '1rem' }}>
              OSCC exists to give students across Odisha a calm, structured place to
              practice that exact workflow. Every repository keeps <code className="mono">main</code>{' '}
              protected, reviews happen in the open, and beginners are never talked down to.
            </p>
            <div style={{ marginTop: '1.75rem' }}>
              <Link to="/community" className="btn-raw btn-raw-sm">
                Meet the Community
                <ArrowRight size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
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
            <span className="section-index">Areas</span>
            <h2 className="section-heading">What you can help build</h2>
            <p className="section-lead">
              Open source is not only writing complex backend code. Every repository needs
              care across design, docs, testing, and automation.
            </p>
          </div>
        </div>

        <div className="flush-2">
          {TRACKS.map((track, idx) => (
            <Reveal key={track.title} delay={idx * 60} className="flush-cell">
              <h3 className="card-subdisplay">{track.title}</h3>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.65rem', fontSize: '0.95rem' }}>
                {track.body}
              </p>
            </Reveal>
          ))}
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

      <section className="sheet-section" style={{ background: 'var(--paper)' }}>
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Who it is for</span>
            <h2 className="section-heading">Where you fit in</h2>
          </div>
        </div>

        <div>
          {AUDIENCE.map((item, i) => (
            <Reveal key={item.num} delay={i * 60} className="index-row" >
              <div className="index-row-num">{item.num}</div>
              <div className="index-row-title">{item.title}</div>
              <div className="index-row-body">{item.body}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Questions</span>
            <h2 className="section-heading">FAQ</h2>
          </div>
        </div>
        <FaqSection items={HOME_FAQS} />
      </section>

      <section className="band-dark" style={{ padding: 'clamp(3rem, 6vw, 5rem) var(--pad-x)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '2rem' }}>
          <div style={{ maxWidth: '46ch' }}>
            <span className="section-index">Join OSCC</span>
            <h2 className="section-heading" style={{ color: 'var(--band-fg)' }}>
              Ready to build in the open?
            </h2>
            <p style={{ color: 'var(--band-muted)', marginTop: '0.85rem', fontSize: '0.98rem' }}>
              Request an organization invite in under a minute, read the contributor guide,
              and say hello in the community group.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href={ORG.connectInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-raw btn-raw-crimson"
            >
              Request Invite
              <ArrowUpRight size={15} />
            </a>
            <Link to="/contribute" className="btn-raw btn-raw-invert">
              Read the Guide
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
