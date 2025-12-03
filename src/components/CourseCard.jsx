import { Link } from 'react-router-dom'
import { formatCurrency } from '../utils/formatCurrency'
import './CourseCard.css'

export default function CourseCard({ course }) {
  return (
    <article className="course-card">
      <img src={course.image} alt={course.title} className="course-card__image" />
      <div className="course-card__body">
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__description">{course.description}</p>
        <div className="course-card__meta">
          <span>{course.duration}</span>
          <span>{course.level}</span>
          <span>{formatCurrency(course.price)}</span>
        </div>
        <div className="course-card__tags">
          {course.tags.map((tag) => (
            <span key={tag} className="course-card__tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="course-card__actions">
          <Link to={`/courses/${course.id}`} className="btn btn--ghost">
            View details
          </Link>
          <Link to={`/courses/${course.id}/buy`} className="btn">
            Buy now
          </Link>
        </div>
        <div className="course-card__footer">
          <Link to={`/courses/${course.id}/feedback`} className="course-card__feedback-link">
            Leave feedback
          </Link>
        </div>
      </div>
    </article>
  )
}
