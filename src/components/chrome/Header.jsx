import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ChevronDown, Menu } from 'lucide-react';
import Logo from './Logo.jsx';
import FloorIndicator from './FloorIndicator.jsx';
import MobileMenu from './MobileMenu.jsx';
import Button from '../ui/Button.jsx';
import Photo from '../ui/Photo.jsx';
import { elevators } from '../../data/elevators.js';
import styles from './Header.module.css';

const links = [
  { to: '/about', label: 'About' },
  { to: '/designs', label: 'Designs' },
  { to: '/services', label: 'Services' },
  { to: '/modernization', label: 'Modernization' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export default function Header({ direction }) {
  const { pathname } = useLocation();
  // Menus remember the page they were opened on, so navigating closes them.
  const [menuOn, setMenuOn] = useState(null);
  const [mobileOn, setMobileOn] = useState(null);
  const menuOpen = menuOn === pathname;
  const mobileOpen = mobileOn === pathname;
  const setMenuOpen = (v) =>
    setMenuOn((cur) => ((typeof v === 'function' ? v(cur === pathname) : v) ? pathname : null));
  const setMobileOpen = (v) => setMobileOn(v ? pathname : null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  // Elevators disclosure: close on Escape or outside click
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOn(null);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenuOn(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, [menuOpen]);

  const elevatorsActive = pathname.startsWith('/elevators');

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Logo />

        <nav className={styles.nav} aria-label="Main">
          <ul role="list" className={styles.list}>
            <li>
              <NavLink to="/about" className={styles.link} viewTransition>
                About
              </NavLink>
            </li>
            <li className={styles.hasMenu} ref={menuRef}>
              <button
                ref={buttonRef}
                type="button"
                className={`${styles.link} ${elevatorsActive ? styles.current : ''}`}
                aria-expanded={menuOpen}
                aria-controls="elevators-menu"
                onClick={() => setMenuOpen((v) => !v)}
              >
                Elevators
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={styles.chev}
                />
              </button>
              <div id="elevators-menu" className={styles.panel} hidden={!menuOpen}>
                <div className={styles.panelInner}>
                  <ul role="list" className={styles.panelList}>
                    {elevators.map((e) => (
                      <li key={e.slug}>
                        <Link
                          to={`/elevators/${e.slug}`}
                          className={styles.panelItem}
                          viewTransition
                        >
                          <span className={styles.panelCode}>{e.code}</span>
                          <span className={styles.panelText}>
                            <span className={styles.panelName}>{e.name}</span>
                            <span className={styles.panelSummary}>{e.capacity}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.panelSide}>
                    <Photo slot="glass-atrium" sizes="240px" className={styles.panelPhoto} alt="" />
                    <Link to="/elevators" className={styles.panelAll} viewTransition>
                      Compare all four types
                    </Link>
                    <Link to="/designs" className={styles.panelAll} viewTransition>
                      Doors, cars and panels
                    </Link>
                  </div>
                </div>
              </div>
            </li>
            {links.slice(1).map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={styles.link} viewTransition>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <FloorIndicator direction={direction} />
          <Button to="/quote" size="small" className={styles.quote}>
            Request a quote
          </Button>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </div>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
