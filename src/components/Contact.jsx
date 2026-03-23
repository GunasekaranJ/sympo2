import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { SectionHeading, RevealOnScroll } from './SectionWrapper'

const socials = [
  { icon: '📸', label: 'Instagram', href: '#' },
  { icon: '🐦', label: 'Twitter/X', href: '#' },
  { icon: '💼', label: 'LinkedIn', href: '#' },
  { icon: '📘', label: 'Facebook', href: '#' },
]

const contacts = [
  { icon: '✉️', label: 'Email', value: 'captcha2k26@dce.edu.in', href: 'mailto:captcha2k26@dce.edu.in' },
  { icon: '📞', label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: '📍', label: 'Address', value: 'Dhanalakshmi College of Engineering, Chennai', href: '#' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', college: '', event: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <SectionWrapper id="contact" className="bg-gradient-to-b from-crimson-950 to-crimson-900/80">
        {/* Ambient glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(0,80,140,0.25) 0%, transparent 70%)', filter: 'blur(40px)' }} />

        <SectionHeading
          eyebrow="Get In Touch"
          title="Register & Contact"
          subtitle="Secure your spot at the most anticipated tech fest of the year"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Registration form */}
          <RevealOnScroll direction="right">
            <div className="glass rounded-3xl p-8 border border-gold-400/15">
              <h3 className="font-heading text-lg gold-text mb-6">Register for CAPTCHA 2K26</h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-4"
                >
                  <div className="text-5xl">🎉</div>
                  <h4 className="font-heading text-xl gold-text">You're Registered!</h4>
                  <p className="font-body text-cyan-50/50 text-sm">
                    We'll be in touch with event details closer to the date.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
                    { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@college.edu' },
                    { key: 'college', label: 'College Name', type: 'text', placeholder: 'Your college' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block font-heading text-[0.65rem] tracking-widest uppercase text-cyan-300/50 mb-1.5">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key]}
                        onChange={e => setForm(p => ({ ...p, [field.key]: e.target.value }))}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-navy-800/40 border border-gold-400/15 text-cyan-50 placeholder-cyan-100/20 font-body text-sm focus:outline-none focus:border-gold-400/40 focus:shadow-[0_0_15px_rgba(0,212,255,0.1)] transition-all duration-300"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block font-heading text-[0.65rem] tracking-widest uppercase text-cyan-300/50 mb-1.5">
                      Preferred Event
                    </label>
                    <select
                      value={form.event}
                      onChange={e => setForm(p => ({ ...p, event: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-navy-800/40 border border-gold-400/15 text-cyan-50 font-body text-sm focus:outline-none focus:border-gold-400/40 transition-all duration-300"
                      required
                    >
                      <option value="" className="bg-[#041225]">Select an event</option>
                      {['Code Storm', 'AI Arena', 'Hackathon', 'Paper Presentation', 'UI/UX Design', 'Cyber Siege'].map(e => (
                        <option key={e} value={e} className="bg-[#041225]">{e}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="shimmer-btn w-full py-3.5 rounded-xl text-white font-heading text-xs tracking-[0.2em] uppercase mt-2 hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Register Now →
                  </button>
                  <p className="text-center font-body text-[0.65rem] text-cyan-300/30">
                    Limited seats · Register before 05 April 2026
                  </p>
                </form>
              )}
            </div>
          </RevealOnScroll>

          {/* Contact info */}
          <RevealOnScroll direction="left" delay={0.15}>
            <div className="space-y-6">
              {contacts.map(c => (
                <a key={c.label} href={c.href}
                  className="glass rounded-2xl p-5 border border-gold-400/10 flex items-center gap-4 hover:border-gold-400/30 hover:shadow-[0_0_20px_rgba(0,212,255,0.1)] transition-all duration-300 group block">
                  <span className="text-2xl">{c.icon}</span>
                  <div>
                    <div className="font-heading text-[0.6rem] tracking-widest uppercase text-cyan-300/40 mb-0.5">{c.label}</div>
                    <div className="font-body text-sm text-cyan-50/70 group-hover:text-gold-400 transition-colors">{c.value}</div>
                  </div>
                </a>
              ))}

              {/* Socials */}
              <div className="glass rounded-2xl p-5 border border-gold-400/10">
                <p className="font-heading text-[0.6rem] tracking-widest uppercase text-cyan-300/40 mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {socials.map(s => (
                    <a key={s.label} href={s.href}
                      className="w-10 h-10 rounded-full glass border border-gold-400/15 flex items-center justify-center text-lg hover:border-gold-400/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.2)] transition-all duration-300 hover:scale-110">
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="glass rounded-2xl overflow-hidden border border-gold-400/10 h-40 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-cover bg-center opacity-20"
                  style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=60)' }} />
                <div className="relative text-center">
                  <p className="text-2xl mb-1">📍</p>
                  <p className="font-heading text-xs tracking-widest uppercase text-gold-400/60">Chennai, Tamil Nadu</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </SectionWrapper>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gold-400/10 bg-crimson-950/90">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <div className="font-display text-sm gold-text mb-1">CAPTCHA 2K26</div>
            <div className="font-body text-xs text-cyan-100/30">Dhanalakshmi College of Engineering · Chennai</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="ornament-line" style={{ maxWidth: '30px' }} />
            <div className="w-1 h-1 rounded-full bg-gold-400/40" />
            <div className="ornament-line-rev" style={{ maxWidth: '30px' }} />
          </div>
          <div className="font-heading text-[0.62rem] tracking-widest uppercase text-cyan-300/30 text-center md:text-right">
            © 2026 CAPTCHA 2K26 · All Rights Reserved
          </div>
        </div>
      </footer>
    </>
  )
}
