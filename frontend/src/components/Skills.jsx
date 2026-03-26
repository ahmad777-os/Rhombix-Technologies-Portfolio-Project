import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript,
  SiCplusplus, SiPython, SiGit, SiGithub, SiTailwindcss, SiHtml5
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import { HiCode, HiDatabase, HiDesktopComputer } from 'react-icons/hi';

const skillGroups = [
  {
    category: 'Frontend', icon: HiDesktopComputer,
    skills: [
      { name: 'React.js', icon: SiReact, level: 90 },
      { name: 'JavaScript', icon: SiJavascript, level: 88 },
      { name: 'HTML5', icon: SiHtml5, level: 95 },
      { name: 'CSS3', icon: FaCss3Alt, level: 90 },
      { name: 'Tailwind', icon: SiTailwindcss, level: 80 }
    ]
  },
  {
    category: 'Backend', icon: HiCode,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 85 },
      { name: 'Express.js', icon: SiExpress, level: 83 },
      { name: 'MongoDB', icon: SiMongodb, level: 80 }
    ]
  },
  {
    category: 'Languages & Tools', icon: HiDatabase,
    skills: [
      { name: 'C++', icon: SiCplusplus, level: 78 },
      { name: 'Python', icon: SiPython, level: 70 },
      { name: 'Git', icon: SiGit, level: 85 },
      { name: 'GitHub', icon: SiGithub, level: 88 }
    ]
  }
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" ref={ref} style={{ padding: '8rem 5%', background: 'var(--dark)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <p className="section-label">Expertise</p>
          <h2 className="section-title">Technical <em style={{ color: 'var(--gold)' }}>Arsenal</em></h2>
          <div className="gold-line" style={{ margin: '1.5rem auto' }} />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {skillGroups.map((group, gi) => (
            <motion.div key={group.category}
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.15 }}
              style={{ border: '1px solid rgba(201,168,76,0.12)', padding: '2.5rem', background: 'rgba(201,168,76,0.015)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem' }}>
                <group.icon style={{ color: 'var(--gold)', fontSize: '1.3rem' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400 }}>{group.category}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <skill.icon style={{ color: 'var(--gold)', fontSize: '1rem' }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--white)' }}>{skill.name}</span>
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--gold)' }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: '2px', background: 'rgba(201,168,76,0.1)', position: 'relative' }}>
                      <motion.div
                        initial={{ width: 0 }} animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: gi * 0.15 + si * 0.08 }}
                        style={{ height: '100%', background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}