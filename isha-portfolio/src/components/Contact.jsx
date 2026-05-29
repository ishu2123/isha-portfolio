import { useState, useRef } from 'react'
import emailjs from 'emailjs-com'
import { FiSend, FiMapPin, FiMail, FiPhone } from 'react-icons/fi'
import '../styles/Contact.css'


const EMAILJS_SERVICE_ID  ='service_nyp8yof'   
const EMAILJS_TEMPLATE_ID ='template_5ssp8oj'  
const EMAILJS_PUBLIC_KEY  ='YP9eo3yo0v_1htHY9'   

const contactInfo = [
  { icon: <FiMail />, label: 'Email', value: 'ishuesa@gmail.com', href: 'mailto:ishuesa@gmail.com' },
  { icon: <FiPhone />, label: 'Phone', value: '+977-9847382495', href: 'tel:+9779847382495' },
  { icon: <FiMapPin />, label: 'Location', value: 'Banepa 10, Nepal', href: null },
]

const INITIAL = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'
  const formRef = useRef(null)

 
  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.email.trim())   e.email   = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim()) e.message = 'Message cannot be empty.'
    return e
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    // Clear error on edit
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          subject:    form.subject,
          message:    form.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm(INITIAL)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact__inner">

        {/* ── Left info panel ── */}
        <div className="contact__info">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">
            Let's Work<br />
            <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Together</em>
          </h2>
          <p className="contact__intro">
            Whether you're looking for a design intern, a freelance collaborator,
            or just want to say hi — my inbox is always open. I'll get back to you
            within 24 hours.
          </p>

          <div className="contact__details">
            {contactInfo.map(c => (
              <div key={c.label} className="contact__detail">
                <span className="contact__detail-icon">{c.icon}</span>
                <div>
                  <span className="contact__detail-label">{c.label}</span>
                  {c.href
                    ? <a href={c.href} className="contact__detail-value">{c.value}</a>
                    : <span className="contact__detail-value">{c.value}</span>
                  }
                </div>
              </div>
            ))}
          </div>
        </div>

       
        <div className="contact__form-wrap">
          <form
            ref={formRef}
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
          >
      
            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Isha KC"
                  value={form.name}
                  onChange={handleChange}
                  className={errors.name ? 'input--error' : ''}
                />
                {errors.name && <span className="contact__error">{errors.name}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={errors.email ? 'input--error' : ''}
                />
                {errors.email && <span className="contact__error">{errors.email}</span>}
              </div>
            </div>

            
            <div className="contact__field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Design Internship Opportunity"
                value={form.subject}
                onChange={handleChange}
                className={errors.subject ? 'input--error' : ''}
              />
              {errors.subject && <span className="contact__error">{errors.subject}</span>}
            </div>

        
            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about the project or opportunity..."
                value={form.message}
                onChange={handleChange}
                className={errors.message ? 'input--error' : ''}
              />
              {errors.message && <span className="contact__error">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="btn btn-primary contact__submit"
              disabled={status === 'sending'}
            >
              {status === 'sending'
                ? 'Sending…'
                : <><FiSend size={16} /> Send Message</>
              }
            </button>

        
            {status === 'success' && (
              <p className="contact__feedback contact__feedback--success">
                ✓ Message sent! I'll reply within 24 hours.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__feedback contact__feedback--error">
                ✗ Something went wrong. Please email me directly at ishuesa@gmail.com
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
