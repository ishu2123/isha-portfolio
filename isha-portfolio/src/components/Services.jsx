import { MdDesignServices, MdBrush, MdCode, MdAccountTree } from 'react-icons/md'
import '../styles/Services.css'

const services = [
  {
    icon: <MdDesignServices size={32} />,
    title: 'UI/UX Design',
    description:
      'Designing intuitive, user-centered interfaces — from early research and user flows to polished high-fidelity screens. Every pixel serves a purpose.',
    highlights: ['User Research', 'Wireframes', 'High-fidelity UI', 'Usability Review'],
  },
  {
    icon: <MdBrush size={32} />,
    title: 'Graphic Design',
    description:
      'Creating visual content that communicates clearly and looks great — social media graphics, brand materials, posters, and marketing creatives.',
    highlights: ['Social Media Kits', 'Posters & Banners', 'Brand Identity', 'Marketing Creatives'],
  },
  {
    icon: <MdCode size={32} />,
    title: 'Frontend Development',
    description:
      'Turning designs into living, breathing websites with React, HTML, CSS, and JavaScript. Fast, accessible, and pixel-perfect on every screen size.',
    highlights: ['React.js', 'Responsive Web Design', 'HTML5 & CSS3', 'JavaScript'],
  },
  {
    icon: <MdAccountTree size={32} />,
    title: 'Wireframing & Prototyping',
    description:
      'Building interactive prototypes in Figma to test ideas early, validate flows, and hand off developer-ready specs — before a single line of code is written.',
    highlights: ['Information Architecture', 'Figma Prototypes', 'Component Libraries', 'Design Systems'],
  },
]

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="services__header">
          <p className="section-label">What I Offer</p>
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">
            From the first sketch to a live, responsive website — I can help at
            every stage of the design and development process.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <div key={s.title} className="service-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="service-card__icon">{s.icon}</div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.description}</p>
              <ul className="service-card__list">
                {s.highlights.map(h => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
