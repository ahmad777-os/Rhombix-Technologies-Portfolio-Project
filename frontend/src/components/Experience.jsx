import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiBriefcase, HiCalendar, HiLocationMarker } from 'react-icons/hi';
import { BsCheckCircleFill } from 'react-icons/bs';

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" ref={ref} style={{ padding: '8rem 5%', position: 'relative' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '5rem' }}>
          <p className="section-label">Career</p>
          <h2 className="section-title">Work <em style={{ color: 'var(--gold)' }}>Experience</em></h2>
          <div className="gold-line" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
          style={{ border: '1px solid rgba(201,168,76,0.2)', padding: '3rem', background: 'rgba(201,168,76,0.02)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '-1px', left: '3rem', right: '3rem', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.5rem' }}>
                <HiBriefcase style={{ color: 'var(--gold)' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 400 }}>MERN Stack Developer Intern</h3>
              </div>
              <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>Skillify</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--white-dim)', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                <HiCalendar style={{ color: 'var(--gold)' }} />
                Sep 2025 — Oct 2025
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--white-dim)', fontSize: '0.85rem' }}>
                <HiLocationMarker style={{ color: 'var(--gold)' }} />
                Remote
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: 'rgba(201,168,76,0.1)', margin: '1.5rem 0' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              'Developed full-stack blog application with user authentication, role-based access control, and RESTful APIs',
              'Built responsive React.js frontend integrated with Express.js backend handling 500+ CRUD operations',
              'Implemented JWT-based authentication ensuring secure user sessions and protected routes'
            ].map((point, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                <BsCheckCircleFill style={{ color: 'var(--gold)', fontSize: '0.85rem', marginTop: '3px', flexShrink: 0 }} />
                <p style={{ color: 'var(--white-dim)', lineHeight: 1.7, fontSize: '0.9rem' }}>{point}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}
          style={{ marginTop: '4rem', padding: '2rem 3rem', border: '1px solid rgba(201,168,76,0.08)', background: 'rgba(201,168,76,0.01)' }}>
          <p className="section-label" style={{ marginBottom: '0.5rem' }}>Testimonial</p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--white-dim)', lineHeight: 1.8 }}>
            "Ahmad demonstrated exceptional dedication and technical proficiency throughout his internship. His ability to deliver production-ready code consistently impressed our senior team."
          </p>
          <p style={{ marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>— SKILLIFY TEAM</p>
        </motion.div>
      </div>
    </section>
  );
}