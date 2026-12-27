import { ArrowUpRight } from 'lucide-react';
import { ODISHA_DISTRICTS, ORG, ORG_TEAMS } from '../data/org';

const CHANNELS = [
  { name: 'GitHub Organization', note: 'Repos, issues, and reviews', href: ORG.githubUrl },
  { name: 'WhatsApp Community', note: 'Chat and debugging help', href: ORG.whatsappCommunity },
  { name: 'WhatsApp Channel', note: 'Important announcements', href: ORG.whatsappChannel },
  { name: 'Bluesky', note: 'Public updates', href: ORG.bluesky },
  { name: 'LinkedIn', note: 'Organization updates', href: ORG.linkedin }
] as const;

export function CommunityPage() {
  return (
    <>
      <section className="page-banner">
        <span className="section-index">People</span>
        <h1 className="page-title">Community</h1>
        <p className="page-lead">
          A free, student-run group across Odisha. Join the org, say hi in chat, and
          build with peers from any district.
        </p>
      </section>

      <section className="sheet-section">
        <div className="flush-2">
          <div className="flush-cell">
            <span className="section-index">Join us</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.4rem)' }}>
              Get invited in 3 steps
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginTop: '0.75rem', fontSize: '0.95rem' }}>
              Our Connect Bot handles GitHub organization invites automatically.
            </p>
            <ul className="raw-checklist">
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>Open the invite form on GitHub and enter your username.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>The bot sends an official org invite with read-only access.</span>
              </li>
              <li>
                <span className="raw-square" aria-hidden="true" />
                <span>Accept the invite from your email or GitHub notifications.</span>
              </li>
            </ul>
            <div style={{ marginTop: '1.75rem' }}>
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
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', background: 'var(--paper)' }}>
            {CHANNELS.map((ch) => (
              <a
                key={ch.name}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-row"
              >
                <div>
                  <div className="channel-name">{ch.name}</div>
                  <div className="channel-note">{ch.note}</div>
                </div>
                <ArrowUpRight size={18} className="channel-arrow" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Teams</span>
            <h2 className="section-heading">Who runs what</h2>
            <p className="section-lead">
              Four simple GitHub teams keep reviews, bots, and local sessions organized.
            </p>
          </div>
        </div>
        <div className="flush-2">
          {ORG_TEAMS.map((team) => (
            <div key={team.name} className="flush-cell">
              <h3 className="mono" style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--crimson)' }}>
                {team.name}
              </h3>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.5rem', fontSize: '0.94rem' }}>
                {team.scope}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Reach</span>
            <h2 className="section-heading">All 30 districts</h2>
            <p className="section-lead">
              Students from every district in Odisha are equally welcome.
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

      <section className="band-dark" style={{ padding: 'clamp(2.5rem, 5vw, 4rem) var(--pad-x)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div style={{ maxWidth: '58ch' }}>
            <span className="section-index">Code of Conduct</span>
            <h2 className="section-heading" style={{ color: 'var(--band-fg)', fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)' }}>
              Be kind, skip the spam.
            </h2>
            <p style={{ color: 'var(--band-muted)', marginTop: '0.65rem', fontSize: '0.95rem' }}>
              No harassment, trolling, or paid course promos across our GitHub org,
              chats, or events.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a
              href={ORG.codeOfConductUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-raw btn-raw-invert"
            >
              Read Policy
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
