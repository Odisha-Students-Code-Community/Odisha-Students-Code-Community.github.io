import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ORG } from '../data/org';

type Category = 'all' | 'workshop' | 'sprint' | 'meetup' | 'hackathon';

const TABS: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'sprint', label: 'Sprints' },
  { id: 'meetup', label: 'Meetups' },
  { id: 'hackathon', label: 'Hackathons' }
];

const FORMATS = [
  {
    title: 'Hands-on workshops',
    body: 'Practical sessions covering Git, pull requests, debugging, and reading open-source repositories — no long slide decks.'
  },
  {
    title: 'PR sprints',
    body: 'Focused 2–3 hour build sessions where students pick real issues, ship pull requests, and get live reviews from maintainers.'
  },
  {
    title: 'Campus meetups',
    body: 'Informal gatherings across colleges in Odisha to meet fellow builders, share demos, and find collaborators.'
  },
  {
    title: 'Build weekends',
    body: 'Open-ended weekend hackathons focused on shipping usable tools that stay open source after the event ends.'
  }
] as const;

const HOST_STEPS = [
  {
    num: '1',
    title: 'Pick a format and date',
    body: 'Decide whether you want an online sprint or an in-person campus session, and pick a realistic window.'
  },
  {
    num: '2',
    title: 'Submit an event proposal',
    body: 'Share your venue or link, expected audience size, and what topics or repos you want to cover.'
  },
  {
    num: '3',
    title: 'Publish and run it',
    body: 'Once confirmed, we list it here, share it in the announcement channel, and help prepare starter issues.'
  }
] as const;

export function EventsPage() {
  const [category, setCategory] = useState<Category>('all');

  return (
    <>
      <section className="page-banner">
        <span className="section-index">Schedule</span>
        <h1 className="page-title">Events</h1>
        <p className="page-lead">
          Confirmed workshops, sprints, meetups, and hackathons across Odisha. Nothing
          fake or outdated gets listed here.
        </p>
      </section>

      <section className="sheet-section">
        <div className="filter-strip" role="tablist" aria-label="Filter events">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              className={`filter-tab${category === tab.id ? ' active' : ''}`}
              onClick={() => setCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="ledger-empty">
          <div className="ledger-empty-num">00</div>
          <h2 className="ledger-empty-title">
            No {category === 'all' ? 'events' : `${category}s`} scheduled yet.
          </h2>
          <p className="ledger-empty-copy">
            There is nothing on the calendar right now. Want to run a workshop or
            open-source sprint at your campus?
          </p>
          <a
            href={ORG.hostEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-raw btn-raw-crimson"
          >
            Propose an Event
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      <section className="sheet-section">
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Formats</span>
            <h2 className="section-heading">What we run</h2>
          </div>
        </div>
        <div className="flush-2">
          {FORMATS.map((fmt, i) => (
            <Reveal key={fmt.title} delay={i * 50} className="flush-cell">
              <h3 className="card-subdisplay">{fmt.title}</h3>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.6rem', fontSize: '0.95rem' }}>
                {fmt.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sheet-section" style={{ background: 'var(--paper)' }}>
        <div className="sheet-section-head">
          <div>
            <span className="section-index">Host with us</span>
            <h2 className="section-heading">How to propose an event</h2>
          </div>
        </div>
        <div>
          {HOST_STEPS.map((step) => (
            <div key={step.num} className="index-row">
              <div className="index-row-num">{step.num}</div>
              <div className="index-row-title">{step.title}</div>
              <div className="index-row-body">{step.body}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
