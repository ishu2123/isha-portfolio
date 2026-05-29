import { FiDownload } from 'react-icons/fi'
import '../styles/About.css'

const stats = [
  { number: '3+', label: 'Projects Completed' },
  { number: '2+', label: 'Years of Design' },
  { number: '1', label: 'AWS Certification' },
]

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__inner">

        {/* ── Left: image + stats ── */}
        <div className="about__visual">
          <div className="about__img-wrap">
            <img
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&q=80"
              alt="Working on design"
              className="about__img"
            />
            <div className="about__img-accent" aria-hidden="true" />
          </div>

          {/* Stats row */}
          <div className="about__stats">
            {stats.map(s => (
              <div key={s.label} className="about__stat">
                <strong>{s.number}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: text ── */}
        <div className="about__text">
          <p className="section-label">About Me</p>
          <h2 className="section-title">
            Designer who also<br />
            <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>writes code</em>
          </h2>

          <p className="about__para">
            I'm Isha KC, a Computer Systems Engineering student at the University of
            Sunderland (ISMT College, Nepal), graduating in 2026. My world sits right
            at the intersection of design and development — I care deeply about how
            things look <em>and</em> how they work.
          </p>

          <p className="about__para">
            Whether I'm crafting a mobile app prototype in Figma, building a responsive
            React website, or designing a brand kit in Canva, I bring the same intention:
            make it clean, functional, and genuinely delightful to use.
          </p>

          <p className="about__para">
            I'm currently looking for a <strong>Graphic Design or UI/UX internship</strong> where
            I can apply my creative and technical skills to real-world projects while
            continuing to grow. I'm AWS Cloud Foundations certified (April 2025) and
            comfortable working across the full design-to-development pipeline.
          </p>

          {/* Interests */}
          <div className="about__interests">
            {['UI/UX Design', 'Graphic Design', 'React', 'Branding', 'Prototyping'].map(t => (
              <span key={t} className="about__tag">{t}</span>
            ))}
          </div>

          <a
            href="/isha-cv.pdf"
            download
            className="btn btn-outline about__cv-btn"
          >
            <FiDownload size={16} /> Download CV
          </a>
        </div>
      </div>
    </section>
  )
}
