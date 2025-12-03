import { Link } from 'react-router-dom'
import courses from '../data/courses'
import './Home.css'

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">Million Dollar Connection Program</p>
          <h1>Elevate your mindset. Scale your impact.</h1>
          <p className="hero__subtitle">
            Life coaching and business programs designed to unlock your next million by mastering mindset, systems, and high-ticket offers.
          </p>
          <div className="hero__actions">
            <Link to="/courses" className="btn btn--large">
              Explore courses
            </Link>
            <Link to="/feedback" className="btn btn--ghost btn--large">
              Share feedback
            </Link>
          </div>
        </div>
        <div className="hero__stats">
          <div className="stat">
            <span className="stat__value">500+</span>
            <span className="stat__label">Clients coached</span>
          </div>
          <div className="stat">
            <span className="stat__value">$10M+</span>
            <span className="stat__label">Revenue influenced</span>
          </div>
          <div className="stat">
            <span className="stat__value">4.9★</span>
            <span className="stat__label">Average rating</span>
          </div>
        </div>
      </section>

      <section className="home__section">
        <h2>Featured programs</h2>
        <div className="home__courses-grid">
          {courses.slice(0, 3).map((course) => (
            <Link key={course.id} to={`/courses/${course.id}`} className="home__course-card">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <span className="home__course-link">View details →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home__section home__section--alt">
        <h2>What you&apos;ll master</h2>
        <div className="home__pill-list">
          <span>High-performance mindset</span>
          <span>Offer design & positioning</span>
          <span>Sales call mastery</span>
          <span>Client success systems</span>
          <span>Accountability rituals</span>
        </div>
      </section>
    </div>
  )
}
