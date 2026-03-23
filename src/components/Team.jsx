import SectionWrapper, { SectionHeading, RevealOnScroll } from './SectionWrapper'

const faculty = [
  { name: 'Dr. Priya Sharma', role: 'Head of Department', dept: 'Computer Science', avatar: '👩‍🏫' },
  { name: 'Prof. Arjun Nair', role: 'Faculty Coordinator', dept: 'Information Technology', avatar: '👨‍🏫' },
  { name: 'Dr. Meena Rajan', role: 'Technical Advisor', dept: 'AI & Data Science', avatar: '👩‍🏫' },
]

const students = [
  { name: 'Aakash Kumar', role: 'Chief Organiser', avatar: '👨‍💻' },
  { name: 'Divya Menon', role: 'Events Head', avatar: '👩‍💻' },
  { name: 'Rohan Sriram', role: 'Tech Lead', avatar: '👨‍💻' },
  { name: 'Sneha Pillai', role: 'Design Lead', avatar: '👩‍💻' },
  { name: 'Karthik Raj', role: 'Logistics', avatar: '👨‍💻' },
  { name: 'Ananya Bose', role: 'PR & Outreach', avatar: '👩‍💻' },
]

function MemberCard({ member, showDept, delay }) {
  return (
    <RevealOnScroll delay={delay} direction="up">
      <div className="glass card-glow rounded-2xl p-6 border border-gold-400/10 text-center group">
        <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl relative"
          style={{ background: 'linear-gradient(135deg, #003a5c, #071e3d)', border: '1px solid rgba(255,215,0,0.25)', boxShadow: '0 0 20px rgba(0,212,255,0.1)' }}>
          {member.avatar}
          <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ boxShadow: '0 0 20px rgba(0,212,255,0.4)', border: '1px solid rgba(0,212,255,0.5)' }} />
        </div>
        <h4 className="font-heading text-sm font-bold gold-text mb-1">{member.name}</h4>
        <p className="font-heading text-[0.65rem] tracking-wider uppercase text-cyan-300/60">{member.role}</p>
        {showDept && member.dept && (
          <p className="font-body text-xs text-cyan-50/30 mt-1">{member.dept}</p>
        )}
      </div>
    </RevealOnScroll>
  )
}

export default function Team() {
  return (
    <SectionWrapper id="team" className="bg-crimson-950">
      <SectionHeading
        eyebrow="Behind The Scenes"
        title="Our Team"
        subtitle="The dedicated minds crafting your CAPTCHA 2K26 experience"
      />

      {/* Faculty */}
      <RevealOnScroll>
        <div className="flex items-center gap-3 mb-6">
          <div className="ornament-line" />
          <span className="font-heading text-[0.65rem] tracking-[0.3em] uppercase text-cyan-300/40 whitespace-nowrap">Faculty Coordinators</span>
          <div className="ornament-line-rev" />
        </div>
      </RevealOnScroll>

      <div className="grid sm:grid-cols-3 gap-5 mb-14">
        {faculty.map((m, i) => (
          <MemberCard key={m.name} member={m} showDept delay={i * 0.1} />
        ))}
      </div>

      {/* Students */}
      <RevealOnScroll>
        <div className="flex items-center gap-3 mb-6">
          <div className="ornament-line" />
          <span className="font-heading text-[0.65rem] tracking-[0.3em] uppercase text-cyan-300/40 whitespace-nowrap">Student Coordinators</span>
          <div className="ornament-line-rev" />
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {students.map((m, i) => (
          <MemberCard key={m.name} member={m} showDept={false} delay={i * 0.07} />
        ))}
      </div>
    </SectionWrapper>
  )
}
