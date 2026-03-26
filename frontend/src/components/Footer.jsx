import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(201,168,76,0.1)', padding: '3rem 5%' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--gold)', fontStyle: 'italic' }}>
          Ahmad<span style={{ color: 'var(--white)', fontStyle: 'normal' }}>.</span>
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', color: 'var(--white-dim)' }}>
          © {new Date().getFullYear()} AHMAD TARIQ — CRAFTED WITH PRECISION
        </p>
        <div style={{ display: 'flex', gap: '1.3rem' }}>
          {[
            { icon: FiGithub, href: 'https://github.com/ahmad777-os' },
            { icon: FiLinkedin, href: 'https://linkedin.com/in/ahmad-tariq-122477388' },
            { icon: FiMail, href: 'mailto:ahmadtariq7799@gmail.com' }
          ].map(({ icon: Icon, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer"
              style={{ color: 'var(--white-dim)', fontSize: '1.1rem', transition: 'color 0.3s', cursor: 'none' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--white-dim)'}>
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}