import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ODISHA_DISTRICTS, ORG, ORG_TEAMS, VALUES } from '../data/org';

const CHANNELS = [
  { name: 'GitHub Organization', note: 'Org profile and governance', href: ORG.githubUrl },
  { name: 'Connect Bot', note: 'Automated org invite', href: ORG.connectInviteUrl },
  { name: 'WhatsApp Community', note: 'Peer help and discussions', href: ORG.whatsappCommunity },
  { name: 'WhatsApp Channel', note: 'Announcements only', href: ORG.whatsappChannel },
  { name: 'Bluesky', note: 'Public updates', href: ORG.bluesky },
  { name: 'LinkedIn', note: 'Organization updates', href: ORG.linkedin }
] as const;

const CAMPUS_STEPS = [
  {
    num: '1',
    title: 'Gather a small group',
    body: 'Even five curious students in a lab or study hall is enough to run your first Git & PR sprint.'
  },
  {
    num: '2',
    title: 'Coordinate with maintainers',
    body: 'Open an issue before your date so maintainers can point you to beginner-friendly tasks and be around to review PRs.'
  },
  {
    num: '3',
    title: 'Ship small, real PRs',
    body: 'Focus on helping every attendee finish one real fork, branch, commit, and pull request before wrapping up.'
  }
] as const;

export function CommunityPage() {
  return (
    <>
      <section className="page-banner">
        <span className="section-index">People &amp; governance</span>
        <h1 className="page-title">Community</h1>
        <p className="page-lead">
          Student-run, transparent, and open to everyone across all 30 districts of Odisha.
        </p>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Values</span>
            <h2 className="section-heading">How we work</h2>
          </div>
        </div>
        <div>
          {VALUES.map((val, i) => (
            <Reveal key={val.num} delay={i * 50} className="index-row">
              <div className="index-row-num">{val.num}</div>
              <div className="index-row-title">{val.title}</div>
              <div className="index-row-body">{val.body}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Onboarding</span>
            <h2 className="section-heading">Connect Bot</h2>
            <p className="section-lead">
              Joining the GitHub organization is handled automatically through an issue form.
            </p>
          </div>
          <a
            href={ORG.connectInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-raw btn-raw-crimson"
          >
            Request Invite
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="flush-3">
          <div className="flush-cell">
            <span className="section-index">First</span>
            <h3 className="card-subdisplay">Open the invite form</h3>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.55rem', fontSize: '0.93rem' }}>
              Submit the invitation issue template on GitHub.
            </p>
          </div>
          <div className="flush-cell">
            <span className="section-index">Second</span>
            <h3 className="card-subdisplay">Bot sends invite</h3>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.55rem', fontSize: '0.93rem' }}>
              GitHub Actions checks your handle and invites you with read-only base access.
            </p>
          </div>
          <div className="flush-cell">
            <span className="section-index">Third</span>
            <h3 className="card-subdisplay">Accept and join</h3>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.55rem', fontSize: '0.93rem' }}>
              Accept the invite from your email or GitHub notifications to join the team.
            </p>
          </div>
        </div>
      </section>

      <section className="sheet-section" style={{ background: 'var(--paper)' }}>
        <div className="flush-2">
          <div className="flush-cell">
            <span className="section-index">Governance</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
              Decisions in the open
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.8rem', fontSize: '0.95rem', lineHeight: 1.7 }}>
              New repositories, breaking changes, and policy updates are discussed in
              GitHub issues so anyone can read the reasoning behind a choice. There are no
              secret backroom rules.
            </p>
          </div>
          <div className="flush-cell">
            <span className="section-index">Stewardship</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
              How you earn maintain access
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.8rem', fontSize: '0.95rem', lineHeight: 1.7 }}>
              Students who consistently review pull requests, triage issues thoughtfully,
              and help newcomers get invited to help maintain projects.
            </p>
          </div>
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Teams</span>
            <h2 className="section-heading">Organization structure</h2>
          </div>
        </div>
        <div className="flush-2">
          {ORG_TEAMS.map((team) => (
            <div key={team.name} className="flush-cell">
              <h3 className="mono" style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--crimson)' }}>
                @{ORG.githubOrg}/{team.name}
              </h3>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.55rem', fontSize: '0.94rem' }}>
                {team.scope}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Campus sprints</span>
            <h2 className="section-heading">Start a local session</h2>
            <p className="section-lead">
              Bring OSCC to your college or district without waiting for a big conference.
            </p>
          </div>
          <a
            href={ORG.hostEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-raw btn-raw-sm"
          >
            Propose a Session
            <ArrowUpRight size={13} />
          </a>
        </div>
        <div>
          {CAMPUS_STEPS.map((step) => (
            <div key={step.num} className="index-row">
              <div className="index-row-num">{step.num}</div>
              <div className="index-row-title">{step.title}</div>
              <div className="index-row-body">{step.body}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Network</span>
            <h2 className="section-heading">30 districts of Odisha</h2>
            <p className="section-lead">
              Students from every district are welcome to contribute and lead campus sprints.
            </p>
          </div>
        </div>
        <div className="district-matrix">
          {ODISHA_DISTRICTS.map((district) => (
            <div key={district} className="district-item">
              <span className="district-name">{district}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Channels</span>
            <h2 className="section-heading">Where to find us</h2>
          </div>
        </div>
        <div className="flush-3">
          {CHANNELS.map((ch) => (
            <div
              key={ch.name}
              className="flush-cell"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}
            >
              <div>
                <h3 className="card-subdisplay">{ch.name}</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
                  {ch.note}
                </p>
              </div>
              <div>
                <a
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-raw btn-raw-sm"
                >
                  Open
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="band-dark" style={{ padding: 'clamp(2.5rem, 5vw, 4rem) var(--pad-x)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div style={{ maxWidth: '60ch' }}>
            <span className="section-index">Code of Conduct</span>
            <h2 className="section-heading" style={{ color: 'var(--band-fg)', fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)' }}>
              Keep it respectful and spam-free.
            </h2>
            <p style={{ color: 'var(--band-muted)', marginTop: '0.7rem', fontSize: '0.95rem' }}>
              Adapted from Contributor Covenant v2.1. Applies across all OSCC repositories,
              chat channels, and events. No harassment, spam, or paid course promos.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href={ORG.codeOfConductUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-raw btn-raw-invert"
            >
              Full Policy
              <ArrowUpRight size={14} />
            </a>
            <a
              href={ORG.cocReportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-raw btn-raw-crimson"
            >
              Report Issue
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
