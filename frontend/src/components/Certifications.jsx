import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiAcademicCap, HiBadgeCheck } from 'react-icons/hi';

const certs = [
  { title: 'MERN Stack Web Development', issuer: 'Skillify', year: '2025', verified: true }
];

const courses = [
  'Object Oriented Programming', 'Data Structures & Algorithms', 'Software Engineering',
  'Software Re-Engineering', 'Software Design & Architecture', 'Object Oriented Analysis & Design',
  'Operating System', 'Database Management System'
];

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="certifications" ref={ref} style={{ padding: '8rem 5%', position: 'relative' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '5rem' }}>
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certifications &<br /><em style={{ color: 'var(--gold)' }}>Coursework</em></h2>
          <div className="gold-line" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}>
            <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: '1.5rem' }}>CERTIFICATIONS</h3>
            {certs.map((c, i) => (
              <div key={i} style={{ border: '1px solid rgba(201,168,76,0.25)', padding: '2rem', background: 'rgba(201,168,76,0.03)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-1px', left: '1.5rem', right: '1.5rem', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                  <HiAcademicCap style={{ color: 'var(--gold)', fontSize: '1.5rem' }} />
                  {c.verified && <HiBadgeCheck style={{ color: 'var(--gold)', fontSize: '1.2rem' }} />}
                </div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400, marginBottom: '0.3rem' }}>{c.title}</h4>
                <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', marginBottom: '0.2rem' }}>{c.issuer}</p>
                <p style={{ color: 'var(--white-dim)', fontSize: '0.8rem' }}>{c.year}</p>
              </div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--gold)', marginBottom: '1.5rem' }}>ACADEMIC COURSES</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {courses.map((c, i) => (
                <motion.div key={c} initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.06 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.9rem 1.2rem',
                    border: '1px solid rgba(201,168,76,0.08)', background: 'rgba(201,168,76,0.01)',
                    transition: 'border-color 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.08)'}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--gold)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--white-dim)' }}>{c}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#certifications .grid-cert{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}