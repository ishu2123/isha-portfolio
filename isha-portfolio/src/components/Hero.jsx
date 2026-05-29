import { FiArrowDownRight } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebook } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import '../styles/Hero.css'



const PROFILE_IMG = 'https://i.ibb.co/fdyXmZzr/Profile-jpg.jpg'
const socialLinks = [
  { icon: <FaGithub />, href: 'https://github.com/ishuesa', label: 'GitHub' },
  { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/isha-kc2270a92b5', label: 'LinkedIn' },
  { icon: <FaInstagram />, href: 'https://instagram.com/', label: 'Instagram' },
  { icon: <FaFacebook />, href: 'https://facebook.com/', label: 'Facebook' },
  { icon: <MdEmail />, href: 'mailto:ishuesa@gmail.com', label: 'Email' },
]


export default function Hero() {
  return (
    <section className="hero" id="hero">
     
      <div className="hero__blob" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow fade-up">
            <span className="hero__dot" /> Available for Internships
          </p>

          <h1 className="hero__name fade-up" style={{ animationDelay: '0.1s' }}>
            Hi, I'm <br />
            <em>Isha KC</em>
          </h1>

          <p className="hero__tagline fade-up" style={{ animationDelay: '0.2s' }}>
            UI/UX Designer &amp; Frontend Developer
          </p>

          <p className="hero__bio fade-up" style={{ animationDelay: '0.3s' }}>
            I turn ideas into clean, functional digital experiences —
            from Figma mockups and brand identities to responsive React websites.
            Based in Banepa, Nepal.
          </p>

          <div className="hero__actions fade-up" style={{ animationDelay: '0.4s' }}>
            <a href="#projects" className="btn btn-primary">
              View My Work <FiArrowDownRight size={17} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Get in Touch
            </a>
          </div>

          <div className="hero__socials fade-up" style={{ animationDelay: '0.5s' }}>
            {socialLinks.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

       
        <div className="hero__image-wrap fade-up" style={{ animationDelay: '0.25s' }}>
          <div className="hero__image-frame">
            <img src={PROFILE_IMG} alt="Isha KC" className="hero__image" />
          </div>
          {/* Floating badge */}
          <div className="hero__badge hero__badge--design">
            <span>✦</span> UI/UX Design
          </div>
          <div className="hero__badge hero__badge--dev">
            <span>◈</span> React Dev
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll-hint" aria-label="Scroll to about">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </a>
    </section>
  )
}
