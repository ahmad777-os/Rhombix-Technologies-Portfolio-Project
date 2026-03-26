import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { FiArrowDown } from 'react-icons/fi';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      padding: '0 5%', position: 'relative', overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.05) 0%, transparent 60%)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: '45%',
        background: 'linear-gradient(135deg, rgba(201,168,76,0.03) 0%, transparent 100%)',
        borderLeft: '1px solid rgba(201,168,76,0.06)'
      }} />

      <div style={{ maxWidth: '900px', position: 'relative', zIndex: 2 }}>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.3em',
            color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          — Available for Opportunities
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 8vw, 7rem)',
            fontWeight: 300, lineHeight: 1.0, marginBottom: '1rem' }}>
          Ahmad<br />
          <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Tariq</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            color: 'var(--white-dim)', marginBottom: '2rem', fontWeight: 300 }}>
          <TypeAnimation sequence={[
            'MERN Stack Developer', 2000,
            'Full Stack Engineer', 2000,
            'React Specialist', 2000,
            'Node.js Developer', 2000
          ]} repeat={Infinity} />
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          style={{ color: 'var(--white-dim)', maxWidth: '480px', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
          Software Engineering student at Minhaj University Lahore, crafting exceptional digital experiences with the MERN stack. CGPA 3.4/4.0.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link to="projects" smooth duration={600} offset={-80}>
            <button className="btn-primary">View My Work</button>
          </Link>
          <Link to="contact" smooth duration={600} offset={-80}>
            <button className="btn-primary">Get In Touch</button>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
          {[
            { icon: FiGithub, href: 'https://github.com/ahmad777-os' },
            { icon: FiLinkedin, href: 'https://linkedin.com/in/ahmad-tariq-122477388' },
            { icon: FiMail, href: 'mailto:ahmadtariq7799@gmail.com' }
          ].map(({ icon: Icon, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer"
              style={{ color: 'var(--white-dim)', fontSize: '1.2rem', transition: 'color 0.3s', cursor: 'none' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--white-dim)'}>
              <Icon />
            </a>
          ))}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--white-dim)' }}>SCROLL</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <FiArrowDown style={{ color: 'var(--gold)', fontSize: '0.9rem' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}