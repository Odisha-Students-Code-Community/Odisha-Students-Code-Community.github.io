import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ROUTES, ORG } from '../data/org';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="sheet-footer">
      <div className="footer-top">
        <div className="footer-col">
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', lineHeight: 0.95, letterSpacing: '-0.03em' }}>
            OSCC
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--band-muted)', marginTop: '0.85rem', maxWidth: '30ch' }}>
            Odisha Students Code Community. Free, public, open-source student
            collaboration across all 30 districts.
          </p>
        </div>

        <div className="footer-col">
          <div className="footer-label">Pages</div>
          <ul className="footer-list">
            {NAV_ROUTES.map((route) => (
              <li key={route.to}>
                <Link to={route.to} className="footer-link">
                  <span>{route.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-label">Organization</div>
          <ul className="footer-list">
            <li>
              <a href={ORG.githubUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                GitHub Org <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href={ORG.connectInviteUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                Request Invite <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href={ORG.codeOfConductUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                Code of Conduct <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href={ORG.cocReportUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                Report Issue <ArrowUpRight size={12} />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-label">Channels</div>
          <ul className="footer-list">
            <li>
              <a href={ORG.whatsappCommunity} target="_blank" rel="noopener noreferrer" className="footer-link">
                WhatsApp Group <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href={ORG.whatsappChannel} target="_blank" rel="noopener noreferrer" className="footer-link">
                WhatsApp Channel <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href={ORG.bluesky} target="_blank" rel="noopener noreferrer" className="footer-link">
                Bluesky <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href={ORG.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">
                LinkedIn <ArrowUpRight size={12} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-colophon">
        <span>© {year} Odisha Students Code Community (MIT)</span>
        <span>{ORG.locationLabel}</span>
      </div>
    </footer>
  );
}
