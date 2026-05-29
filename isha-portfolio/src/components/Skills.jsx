import { useEffect, useRef, useState } from 'react'
import { skillCategories } from '../data/skills'
import {
  SiFigma, SiCanva,
  SiHtml5, SiJavascript, SiReact, SiGithub
} from 'react-icons/si'
import { MdDesignServices, MdBrush, MdPhotoFilter, MdStyle, MdDevices } from 'react-icons/md'
import '../styles/Skills.css'


const iconMap = {
  'Figma': <SiFigma />,
  'Canva': <SiCanva />,
  'Adobe Photoshop': <MdPhotoFilter />,
  'HTML5': <SiHtml5 />,
  'CSS3': <MdStyle />,
  'JavaScript': <SiJavascript />,
  'React.js': <SiReact />,
  'GitHub': <SiGithub />,
  'UI/UX Design': <MdDesignServices />,
  'Graphic Design': <MdBrush />,
  'Wireframing': <MdDesignServices />,
  'Prototyping': <MdDesignServices />,
  'Responsive Design': <MdDevices />,
}

function SkillBar({ name, level }) {
  const [filled, setFilled] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    // Animate bar when it enters the viewport
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setFilled(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="skill-bar" ref={ref}>
      <div className="skill-bar__header">
        <span className="skill-bar__icon">{iconMap[name] || <MdBrush />}</span>
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__pct">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{ width: filled ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="skills__header">
          <p className="section-label">What I Do</p>
          <h2 className="section-title">Skills &amp; Tools</h2>
          <p className="section-subtitle">
            A blend of design intuition and development know-how — built through
            real projects and continuous self-learning.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map(cat => (
            <div key={cat.category} className="skills__card">
              <div className="skills__card-header">
                <span className="skills__card-icon">{cat.icon}</span>
                <h3 className="skills__card-title">{cat.category}</h3>
              </div>
              <div className="skills__bars">
                {cat.skills.map(s => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
