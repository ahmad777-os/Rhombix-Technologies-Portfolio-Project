import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import axios from 'axios';
import { FiSend } from 'react-icons/fi';
import { HiPhone, HiMail, HiExternalLink } from 'react-icons/hi';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) { setStatus('Please fill all fields'); return; }
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/contact', form);
      setStatus('Message sent successfully!');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('Error sending message. Please try again.');
    }
    setLoading(false);
  };

  const inputStyle = {
    width: '100%', padding: '1rem 1.2rem',
    background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.15)',
    color: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '0.9rem',
    outline: 'none', transition: 'border-color 0.3s'
  };

  return (
    <section id="contact" ref={ref} style={{ padding: '8rem 5%', background: 'var(--dark)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '5rem' }}>
          <p className="section-label">Let's Connect</p>
          <h2 className="section-title">Get In <em style={{ color: 'var(--gold)' }}>Touch</em></h2>
          <div className="gold-line" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '5rem', alignItems: 'start' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}>
            <p style={{ color: 'var(--white-dim)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              I'm currently open to internship and junior developer opportunities. Whether you have a project in mind or just want to say hello — my inbox is always open.
            </p>
            {[
              { icon: HiPhone, label: '03144904217', href: 'tel:03144904217' },
              { icon: HiMail, label: 'ahmadtariq7799@gmail.com', href: 'mailto:ahmadtariq7799@gmail.com' },
              { icon: FiGithub, label: 'github.com/ahmad777-os', href: 'https://github.com/ahmad777-os' },
              { icon: FiLinkedin, label: 'linkedin/ahmad-tariq', href: 'https://linkedin.com/in/ahmad-tariq-122477388' },
              { icon: HiExternalLink, label: 'Portfolio Website', href: 'https://portfolio-alpha-one-8qjp3igz14.vercel.app/' }
            ].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--white-dim)',
                  textDecoration: 'none', fontSize: '0.85rem', marginBottom: '1rem', transition: 'color 0.3s', cursor: 'none' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--white-dim)'}>
                <Icon style={{ color: 'var(--gold)', flexShrink: 0 }} />
                {label}
              </a>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.5)'}
                onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.15)'} />
              <input name="email" value={form.email} onChange={handleChange} placeholder="Your Email" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.5)'}
                onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.15)'} />
            </div>
            <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" style={{ ...inputStyle, marginBottom: '1rem' }}
              onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.5)'}
              onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.15)'} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message" rows={6}
              style={{ ...inputStyle, resize: 'vertical', marginBottom: '1.5rem' }}
              onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.5)'}
              onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.15)'} />
            <button onClick={handleSubmit} disabled={loading} className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', gap: '0.6rem', opacity: loading ? 0.7 : 1 }}>
              <FiSend />
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {status && <p style={{ marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
              color: status.includes('success') ? 'var(--gold)' : '#e74c3c', letterSpacing: '0.1em' }}>{status}</p>}
          </motion.div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#contact > div > div:last-child{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}