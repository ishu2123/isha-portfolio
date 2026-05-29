import { timelineItems } from '../data/timeline'
import { MdSchool, MdVerified, MdWork } from 'react-icons/md'
import '../styles/Timeline.css'

const typeIcon = {
  education: <MdSchool size={18} />,
  certification: <MdVerified size={18} />,
  experience: <MdWork size={18} />,
}

export default function Timeline() {
  return (
    <section className="section timeline" id="timeline">
      <div className="container">
        <div className="timeline__header">
          <p className="section-label">My Journey</p>
          <h2 className="section-title">Education &amp; Experience</h2>
          <p className="section-subtitle">
            The path that shaped my design sensibility and technical skills.
          </p>
        </div>

        <div className="timeline__track">
          
          <div className="timeline__line" aria-hidden="true" />

          {timelineItems.map((item, i) => (
            <div
              key={item.id}
              className={`timeline__item ${i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}
            >
              
              <div className="timeline__dot">
                <span className="timeline__dot-icon">{typeIcon[item.type]}</span>
              </div>

          
              <div className="timeline__card">
                <span className="timeline__year">{item.year}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__place">{item.place}</p>
                <p className="timeline__desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
