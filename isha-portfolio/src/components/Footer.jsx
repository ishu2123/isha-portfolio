import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebook } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import '../styles/Footer.css'

const socials = [
  { icon: <FaGithub />,     href: 'https://github.com/ishuesa',                      label: 'GitHub' },
  { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/isha-kc2270a92b5',    label: 'LinkedIn' },
  { icon: <FaInstagram />,  href: 'https://instagram.com/',                           label: 'Instagram' },
  { icon: <FaFacebook />,   href: 'https://facebook.com/',                            label: 'Facebook' },
  { icon: <MdEmail />,      href: 'mailto:ishuesa@gmail.com',                         label: 'Email' },
]

const navLinks = [
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Journey',  href: '#timeline' },
  { label: 'Contact',  href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">

        {/* Brand */}
        <div className="footer__brand">
          <a href="#hero" className="footer__logo">Isha<span>.</span></a>
          <p className="footer__tagline">
            UI/UX Designer &amp; Frontend Developer<br />
            based in Banepa, Nepal.
          </p>
          <div className="footer__socials">
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick nav */}
        <div className="footer__nav">
          <p className="footer__nav-title">Quick Links</p>
          <ul>
            {navLinks.map(l => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="footer__cta">
          <p className="footer__nav-title">Open to Work</p>
          <p className="footer__cta-text">
            Looking for a design intern or freelancer? Let's create something
            great together.
          </p>
          <a href="#contact" className="btn btn-primary footer__cta-btn">
            Get in Touch
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} Isha KC. All rights reserved.</span>
          <span>Designed &amp; built by Isha KC</span>
        </div>
      </div>
    </footer>
  )
}
