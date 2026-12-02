import { useRef, useState } from 'react';
import { scrollToSection } from '../embed';
import styles from './CompactNavigation.module.css';

export default function CompactNavigation({ title, links }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div id="toolkit-nav-start" />
      <nav className={styles.bar} aria-label="Browse toolkit" onKeyDown={(event) => {
        if (open && event.key === 'Escape') close();
      }}>
        <button
          type="button"
          ref={trigger}
          className={styles.trigger}
          aria-expanded={open}
          aria-controls="toolkit-menu"
          onClick={() => {
            if (!open && trigger.current?.getBoundingClientRect().top > 8) {
              scrollToSection('toolkit-nav-start', 'instant');
            }
            setOpen(!open);
          }}
        >
          <span>{title}</span>
          <span className={styles.browse}>Browse
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </span>
        </button>
        <ul id="toolkit-menu" className={styles.menu} hidden={!open}>
          {links.map(([label, action]) => (
            <li key={label}>
              <button type="button" onClick={() => {
                close();
                action();
              }}>{label}</button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
