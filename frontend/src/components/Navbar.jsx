import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

const links = ['about', 'skills', 'experience', 'projects', 'certifications', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '1.4rem 5%',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(5,5,5,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : 'none',
      transition: 'all 0.4s ease'
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold)', fontStyle: 'italic' }}>
        Ahmad<span style={{ color: 'var(--white)', fontStyle: 'normal' }}>.</span>
      </div>

      <div style={{ display: 'flex', gap: '2.5rem' }} className="nav-desktop">
        {links.map(l => (
          <Link key={l} to={l} smooth duration={600} offset={-80}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.18em',
              textTransform: 'uppercase', color: 'var(--white-dim)', cursor: 'none',
              transition: 'color 0.3s' }}
            onMouseEnter={e => e.target.style.color = 'var(--gold)'}
            onMouseLeave={e => e.target.style.color = 'var(--white-dim)'}>
            {l}
          </Link>
        ))}
      </div>

      <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', color: 'var(--gold)', fontSize: '1.5rem', cursor: 'none', display: 'none' }} className="nav-mobile-btn">
        {open ? <HiX /> : <HiMenuAlt3 />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{ position: 'fixed', inset: 0, background: 'var(--black)', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '2.5rem', zIndex: 999 }}>
            {links.map(l => (
              <Link key={l} to={l} smooth duration={600} offset={-80} onClick={() => setOpen(false)}
                style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--white)', cursor: 'none' }}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}