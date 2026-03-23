import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper, { SectionHeading, RevealOnScroll } from './SectionWrapper'

const tracks = [
  {
    icon: '💻',
    title: 'Code Storm',
    category: 'Competitive',
    desc: 'Algorithmic battles and competitive programming challenges for the sharpest coders.',
    tags: ['DSA', 'Algorithms', 'Speed'],
    prize: '₹10,000',
    team: 'Individual',
    color: '#FF6B35',
  },
  {
    icon: '🤖',
    title: 'AI Arena',
    category: 'Machine Learning',
    desc: 'Build, train and deploy ML models. Showcase your mastery of artificial intelligence.',
    tags: ['ML', 'Deep Learning', 'GenAI'],
    prize: '₹12,000',
    team: '2–3',
    color: '#00D4FF',
  },
  {
    icon: '⚡',
    title: 'Hackathon',
    category: 'Team Build',
    desc: '8-hour intensive challenge. Build a working solution for real-world problem statements.',
    tags: ['Innovation', 'Build', 'Pitch'],
    prize: '₹15,000',
    team: '3–5',
    color: '#FF4444',
  },
  {
    icon: '📄',
    title: 'Paper Presentation',
    category: 'Research',
    desc: 'Present your research before distinguished academic and industry professionals.',
    tags: ['Research', 'IEEE', 'Publish'],
    prize: '₹8,000',
    team: '1–2',
    color: '#4ECDC4',
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    category: 'Design',
    desc: 'Design beautiful, intuitive interfaces and prototype solutions users will love.',
    tags: ['Figma', 'Prototype', 'UX'],
    prize: '₹8,000',
    team: '1–2',
    color: '#A855F7',
  },
  {
    icon: '🔐',
    title: 'Cyber Siege',
    category: 'Security',
    desc: 'Capture the Flag and cybersecurity challenges. Defend, attack, and outsmart rivals.',
    tags: ['CTF', 'Security', 'Hacking'],
    prize: '₹10,000',
    team: '2–3',
    color: '#22C55E',
  },
]

function TrackCard({ track, delay }) {
  const [hovered, setHovered] = useState(false)

  return (
    <RevealOnScroll delay={delay} direction="scale">
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={{
          y: hovered ? -10 : 0,
          scale: hovered ? 1.02 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="glass rounded-2xl p-6 border border-gold-400/10 h-full flex flex-col cursor-default relative overflow-hidden"
        style={{
          boxShadow: hovered
            ? `0 0 40px ${track.color}22, 0 0 80px rgba(0,80,140,0.25)`
            : '0 0 0 transparent',
          borderColor: hovered ? `${track.color}44` : 'rgba(255,180,0,0.1)',
          transition: 'box-shadow 0.35s, border-color 0.35s',
        }}
      >
        {/* Top glow accent */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${track.color}, transparent)` }}
            />
          )}
        </AnimatePresence>

        <div className="flex items-start justify-between mb-4">
          <span className="text-3xl" style={{ filter: `drop-shadow(0 0 10px ${track.color}88)` }}>
            {track.icon}
          </span>
          <span className="font-heading text-[0.6rem] tracking-widest uppercase px-2.5 py-1 rounded-full border"
            style={{ color: track.color, borderColor: `${track.color}44`, background: `${track.color}11` }}>
            {track.category}
          </span>
        </div>

        <h3 className="font-heading text-lg font-bold gold-text mb-2">{track.title}</h3>
        <p className="font-body text-sm text-cyan-50/50 leading-relaxed flex-1">{track.desc}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {track.tags.map(tag => (
            <span key={tag} className="text-[0.65rem] font-heading tracking-wider px-2 py-0.5 rounded-full bg-navy-800/60 text-cyan-100/60">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gold-400/10 flex items-center justify-between">
          <div>
            <div className="text-[0.6rem] font-heading tracking-widest uppercase text-cyan-300/40 mb-0.5">Prize</div>
            <div className="font-heading text-sm font-bold" style={{ color: track.color }}>{track.prize}</div>
          </div>
          <div className="text-right">
            <div className="text-[0.6rem] font-heading tracking-widest uppercase text-cyan-300/40 mb-0.5">Team</div>
            <div className="font-body text-sm text-cyan-100/60">{track.team}</div>
          </div>
        </div>
      </motion.div>
    </RevealOnScroll>
  )
}

export default function Events() {
  return (
    <SectionWrapper id="events" className="bg-gradient-to-b from-crimson-950 to-crimson-900/50">
      <SectionHeading
        eyebrow="Compete & Conquer"
        title="Events & Tracks"
        subtitle="Six battlegrounds, one winner. Choose your domain."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tracks.map((track, i) => (
          <TrackCard key={track.title} track={track} delay={i * 0.08} />
        ))}
      </div>

      {/* Total prize pool banner */}
      <RevealOnScroll delay={0.3}>
        <div className="mt-12 glass rounded-2xl p-8 border border-gold-400/20 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.05) 0%, transparent 70%)' }} />
          <p className="font-heading text-xs tracking-[0.3em] uppercase text-cyan-300/50 mb-2">Total Prize Pool</p>
          <p className="font-display text-5xl gold-text gold-glow">₹63,000+</p>
          <p className="font-body text-cyan-50/40 mt-3 text-sm">Across all tracks · Certificates for all participants</p>
        </div>
      </RevealOnScroll>
    </SectionWrapper>
  )
}
