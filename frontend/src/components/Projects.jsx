import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiCplusplus } from 'react-icons/si';

const projects = [
  { title: 'AI Learning Management System', category: 'SaaS', status: 'In Development',
    desc: 'Comprehensive SaaS platform for programming education with LeetCode-style coding practice, course management, internships, certificates, and AI-powered learning tools.',
    tech: [{ name: 'React', icon: SiReact }, { name: 'Node.js', icon: SiNodedotjs }, { name: 'MongoDB', icon: SiMongodb }], featured: true },
  { title: 'Loan Management System', category: 'MERN', status: 'Completed',
    desc: 'Full LMS for Akuwat Foundation handling loan applications, approvals, tracking with complete admin dashboard and reporting.',
    tech: [{ name: 'React', icon: SiReact }, { name: 'Express', icon: SiExpress }, { name: 'MongoDB', icon: SiMongodb }] },
  { title: 'Social Media Clone', category: 'MERN', status: 'Completed',
    desc: 'Complete social media platform with CRUD posts, reels, likes, comments, profile editing, and follow/unfollow functionality.',
    tech: [{ name: 'React', icon: SiReact }, { name: 'Node.js', icon: SiNodedotjs }, { name: 'MongoDB', icon: SiMongodb }] },
  { title: 'Cloth Shopping Website', category: 'MERN', status: 'Completed',
    desc: 'Full-featured e-commerce platform with product browsing, cart, checkout, and user authentication.',
    tech: [{ name: 'React', icon: SiReact }, { name: 'Express', icon: SiExpress }, { name: 'MongoDB', icon: SiMongodb }] },
  { title: 'Blog Application', category: 'MERN', status: 'Completed',
    desc: 'Users can create blogs, comment on posts, like posts, and visit profiles of other users with rich text support.',
    tech: [{ name: 'React', icon: SiReact }, { name: 'Node.js', icon: SiNodedotjs }, { name: 'MongoDB', icon: SiMongodb }] },
  { title: 'Food Ordering App', category: 'MERN', status: 'Completed',
    desc: 'Full-featured app for browsing restaurants, ordering food, and managing user accounts with order tracking.',
    tech: [{ name: 'React', icon: SiReact }, { name: 'Express', icon: SiExpress }, { name: 'MongoDB', icon: SiMongodb }] },
  { title: 'School Management System', category: 'C++', status: 'Completed',
    desc: 'OOP-based system to manage students, teachers, and classes with complete CRUD operations.',
    tech: [{ name: 'C++', icon: SiCplusplus }] },
  { title: 'Song Listening App', category: 'React', status: 'Completed',
    desc: 'Music player with song listing, playback functionalities, and a clean modern UI.',
    tech: [{ name: 'React', icon: SiReact }] }
];

const cats = ['All', 'MERN', 'React', 'SaaS', 'C++'];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <section id="projects" ref={ref} style={{ padding: '8rem 5%', background: 'var(--dark)' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '3rem' }}>
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Featured <em style={{ color: 'var(--gold)' }}>Projects</em></h2>
          <div className="gold-line" />
        </motion.div>

        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.18em',
                padding: '0.6rem 1.4rem', border: '1px solid',
                borderColor: active === c ? 'var(--gold)' : 'rgba(201,168,76,0.2)',
                background: active === c ? 'rgba(201,168,76,0.1)' : 'transparent',
                color: active === c ? 'var(--gold)' : 'var(--white-dim)',
                cursor: 'none', transition: 'all 0.3s' }}>
              {c.toUpperCase()}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {filtered.map((p, i) => (
              <motion.div key={p.title} layout
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{ border: '1px solid', borderColor: p.featured ? 'rgba(201,168,76,0.35)' : 'rgba(201,168,76,0.1)',
                  padding: '2rem', background: p.featured ? 'rgba(201,168,76,0.04)' : 'rgba(201,168,76,0.01)',
                  position: 'relative', transition: 'border-color 0.3s, transform 0.3s', cursor: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = p.featured ? 'rgba(201,168,76,0.35)' : 'rgba(201,168,76,0.1)'; e.currentTarget.style.transform = 'none'; }}>
                {p.featured && (
                  <div style={{ position: 'absolute', top: '-1px', left: '2rem', right: '2rem', height: '2px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.15em',
                    color: p.featured ? 'var(--gold)' : 'var(--white-dim)', padding: '0.3rem 0.7rem',
                    border: '1px solid', borderColor: p.featured ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.1)' }}>
                    {p.status === 'In Development' ? '⟡ IN DEV' : '✓ LIVE'}
                  </span>
                  <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <FiGithub style={{ color: 'var(--white-dim)', cursor: 'none', transition: 'color 0.3s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                      onMouseLeave={e => e.target.style.color = 'var(--white-dim)'} />
                    <FiExternalLink style={{ color: 'var(--white-dim)', cursor: 'none', transition: 'color 0.3s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                      onMouseLeave={e => e.target.style.color = 'var(--white-dim)'} />
                  </div>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400, marginBottom: '0.8rem', lineHeight: 1.3 }}>{p.title}</h3>
                <p style={{ color: 'var(--white-dim)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {p.tech.map(t => (
                    <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem',
                      fontSize: '0.75rem', color: 'var(--white-dim)', fontFamily: 'var(--font-mono)' }}>
                      <t.icon style={{ color: 'var(--gold)', fontSize: '0.85rem' }} />
                      {t.name}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}