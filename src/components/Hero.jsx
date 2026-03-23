import { useRef } from 'react'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } }
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] } }
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.1 } }
}

// Floating particles component
function Particles() {
  const pts = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    dur: Math.random() * 6 + 4,
    delay: Math.random() * 4,
    color: Math.random() > 0.5 ? '#00D4FF' : '#00CCFF',
    opacity: Math.random() * 0.5 + 0.1,
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pts.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            opacity: p.opacity,
          }}
          animate={{ y: [0, -80, 0], opacity: [p.opacity, 0, p.opacity] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const videoRef = useRef(null)

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover hidden md:block"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80"
        >
          {/* Placeholder — in production, provide your own video URL */}
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        </video>
        {/* Mobile fallback image */}
        <div
          className="md:hidden w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80')` }}
        />
      </div>

      {/* Dark Red Gradient Overlay */}
      <div className="absolute inset-0 z-10 video-overlay" />

      {/* Radial depth rings */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold-400/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-cyan-700/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] rounded-full border border-gold-400/3" />
      </div>

      {/* Particles */}
      <div className="absolute inset-0 z-10">
        <Particles />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-6 max-w-5xl mx-auto flex flex-col items-center gap-6"
      >
        {/* Eyebrow */}
        <motion.div variants={fadeIn} className="flex items-center gap-3">
          <div className="ornament-line" />
          <span className="font-heading text-[0.65rem] tracking-[0.4em] uppercase text-cyan-300/60">
            Dhanalakshmi College of Engineering
          </span>
          <div className="ornament-line-rev" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={fadeUp}
          className="font-display text-[clamp(3rem,12vw,9rem)] leading-none tracking-tight gold-text gold-glow"
        >
          CAPTCHA<br />2K26
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="font-heading text-[clamp(0.7rem,2vw,1rem)] tracking-[0.3em] uppercase text-cyan-100/70"
        >
          ✦ A National Level Technical Symposium ✦
        </motion.p>

        {/* Date / Venue pills */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
          {[
            { icon: '📅', text: '09 April 2026' },
            { icon: '📍', text: 'Dhanalakshmi College of Engineering' },
            { icon: '🕘', text: '09:00 AM Onwards' },
          ].map(item => (
            <div
              key={item.text}
              className="glass px-4 py-2 rounded-full flex items-center gap-2 text-sm text-cyan-50/80"
            >
              <span>{item.icon}</span>
              <span className="font-body text-xs tracking-wide">{item.text}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mt-2">
          <a
            href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="shimmer-btn text-white font-heading text-xs tracking-[0.2em] uppercase px-8 py-3.5 rounded-full shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:shadow-[0_0_50px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Register Now →
          </a>
          <a
            href="#about"
            onClick={e => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="font-heading text-xs tracking-[0.2em] uppercase px-8 py-3.5 rounded-full border border-gold-400/40 text-gold-400 hover:bg-gold-400/10 hover:border-gold-400 transition-all duration-300"
          >
            Explore
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={fadeIn}
          className="mt-12"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-6 h-10 rounded-full border border-gold-400/30 flex justify-center pt-2 mx-auto">
            <div className="w-1 h-1 rounded-full bg-gold-400 animate-bounce" />
          </div>
          <p className="text-[0.6rem] tracking-[0.25em] uppercase text-cyan-300/40 mt-2 font-heading">Scroll</p>
        </motion.div>
      </motion.div>
    </section>
  )
}
