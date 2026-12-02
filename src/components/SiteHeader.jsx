import { useId, useState } from 'react';
import mitLogo from '../assets/mit-logo.png';
import duspLogo from '../assets/dusp-logo.png';
import styles from './SiteHeader.module.css';

const clinic = 'https://renewable-energy.mit.edu';
const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about', children: [{ label: 'Education', path: '/general-8' }] },
  { label: 'Blogs', path: '/blog' },
  { label: 'Publications', path: '/publications' },
  {
    label: 'Research',
    path: '/services-4',
    children: [
      { label: 'Geothermal Energy Networks', path: '/geothermal-energy-networks' },
      { label: 'CBA Toolkit', path: '/cba-toolkit' },
      { label: 'Community-Owned Solar', path: '/community-owned-solar' },
    ],
  },
];

export default function SiteHeader() {
  const id = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logos}>
          <a href={clinic} target="_top">
            <img src={mitLogo} alt="MIT Renewable Energy Clinic" className={styles.clinicLogo} />
          </a>
          <span className={styles.divider} aria-hidden="true" />
          <a href="https://dusp.mit.edu/" target="_top">
            <img src={duspLogo} alt="MIT Department of Urban Studies and Planning" className={styles.duspLogo} />
          </a>
        </div>

        <button
          type="button"
          className={styles.menu}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls={`${id}-nav`}
          onClick={() => {
            setSearchOpen(false);
            setOpenSection('');
            setMenuOpen(!menuOpen);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d={menuOpen ? 'm5 5 14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>

        <nav
          id={`${id}-nav`}
          aria-label="Site"
          className={styles.nav}
          data-open={menuOpen}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menuOpen && !event.defaultPrevented) {
              setMenuOpen(false);
              event.currentTarget.parentElement?.querySelector('button[aria-label="Menu"]')?.focus();
            }
          }}
        >
          {navLinks.map(({ label, path, children }) => {
            const expanded = openSection === label;
            const submenuId = `${id}-${label}`;
            return (
              <div
                key={label}
                className={styles.item}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse' && !menuOpen) setOpenSection(children ? label : '');
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse' && !menuOpen && !event.currentTarget.contains(document.activeElement)) {
                    setOpenSection('');
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpenSection((section) => section === label ? '' : section);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape' && expanded) {
                    event.preventDefault();
                    event.currentTarget.querySelector('button')?.focus();
                    setOpenSection('');
                  }
                }}
              >
                <a href={`${clinic}${path}`} target="_top" className={styles.link}>{label}</a>
                {children && (
                  <>
                    <button
                      type="button"
                      className={styles.disclosure}
                      data-section={label}
                      aria-label={`More ${label} pages`}
                      aria-expanded={expanded}
                      aria-controls={submenuId}
                      onClick={() => setOpenSection(expanded ? '' : label)}
                    >
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
                        <circle cx="8" cy="8" r="7" />
                        <path d="m5 7 3 3 3-3" />
                      </svg>
                    </button>
                    <div id={submenuId} className={styles.dropdown} hidden={!expanded}>
                      {children.map((item) => (
                        <a key={item.path} href={`${clinic}${item.path}`} target="_top">{item.label}</a>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          className={styles.search}
          aria-label="Search"
          aria-expanded={searchOpen}
          aria-controls={`${id}-search`}
          onClick={() => {
            setMenuOpen(false);
            setSearchOpen(!searchOpen);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.1 15.1 4.4 4.4" />
          </svg>
        </button>
        <form
          id={`${id}-search`}
          role="search"
          className={styles.searchForm}
          action={`${clinic}/search`}
          target="_top"
          hidden={!searchOpen}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setSearchOpen(false);
              event.currentTarget.parentElement?.querySelector('button[aria-label="Search"]')?.focus();
            }
          }}
        >
          {searchOpen && <input type="search" name="q" aria-label="Search clinic website" placeholder="Search" autoFocus required />}
          <button type="submit">Search</button>
        </form>

      </div>
    </header>
  );
}
