import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ORG } from '../data/org';

type Category = 'all' | 'workshop' | 'sprint' | 'meetup' | 'hackathon';

const TABS: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'workshop', label: 'Workshops' },
  { id: 'sprint', label: 'Sprints' },
  { id: 'meetup', label: 'Meetups' },
  { id: 'hackathon', label: 'Hackathons' }
];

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
    </>
  );
}
