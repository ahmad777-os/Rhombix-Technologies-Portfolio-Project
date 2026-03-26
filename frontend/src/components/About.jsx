import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiAcademicCap, HiLocationMarker, HiPhone } from 'react-icons/hi';
import { MdEmail } from 'react-icons/md';

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} style={{ padding: '8rem 5%', position: 'relative' }}>
      <div style={{
        position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)',
        fontFamily: 'var(--font-display)', fontSize: 'clamp(6rem, 15vw, 14rem)',
        fontWeight: 300, color: 'rgba(201,168,76,0.03)', userSelect: 'none', pointerEvents: 'none'
      }}>ABOUT</div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <p className="section-label">Who I Am</p>
          <h2 className="section-title">Crafting Digital<br /><em>Excellence</em></h2>
          <div className="gold-line" />
          <p style={{ color: 'var(--white-dim)', lineHeight: 2, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            I'm Ahmad Tariq, a passionate Software Engineering student and MERN Stack Developer based in Lahore, Pakistan. With a strong academic foundation and hands-on project experience, I build scalable, user-centric web applications.
          </p>
          <p style={{ color: 'var(--white-dim)', lineHeight: 2, fontSize: '0.95rem' }}>
            My journey spans full-stack development, from crafting responsive React frontends to architecting robust Node.js backends with MongoDB. I'm driven by clean code, creative problem-solving, and continuous growth.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              { icon: HiAcademicCap, label: 'Education', value: 'BSE — Minhaj University Lahore, CGPA 3.4/4.0' },
              { icon: HiLocationMarker, label: 'Location', value: 'Lahore, Pakistan' },
              { icon: HiPhone, label: 'Phone', value: '03144904217' },
              { icon: MdEmail, label: 'Email', value: 'ahmadtariq7799@gmail.com' }
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{
                display: 'flex', gap: '1.2rem', alignItems: 'flex-start',
                padding: '1.2rem 1.5rem',
                border: '1px solid rgba(201,168,76,0.12)',
                background: 'rgba(201,168,76,0.02)',
                transition: 'border-color 0.3s'
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.12)'}>
                <Icon style={{ color: 'var(--gold)', fontSize: '1.2rem', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--gold)', marginBottom: '0.3rem' }}>{label.toUpperCase()}</p>
                  <p style={{ color: 'var(--white)', fontSize: '0.9rem' }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <style>{`@media(max-width:768px){#about .grid-about{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}