import { Link, useParams } from 'react-router-dom'
import { getCourseById } from '../data/courses'
import { formatCurrency } from '../utils/formatCurrency'
import './CourseDetail.css'

export default function CourseDetail() {
  const { courseId } = useParams()
  const course = getCourseById(courseId)

  if (!course) {
    return (
      <div className="course-detail">
        <h1>Course not found</h1>
        <Link to="/courses" className="btn">
          Back to courses
        </Link>
      </div>
    )
  }

  return (
    <div className="course-detail">
      <img src={course.image} alt={course.title} className="course-detail__image" />
      <div className="course-detail__head">
        <div>
          <h1>{course.title}</h1>
          <p className="course-detail__description">{course.description}</p>
          <div className="course-detail__meta">
            <span>{course.duration}</span>
            <span>{course.level}</span>
            <span>{formatCurrency(course.price)}</span>
          </div>
        </div>
        <div className="course-detail__cta">
          <Link to={`/courses/${course.id}/buy`} className="btn btn--large">
            Buy now
          </Link>
          <Link to={`/courses/${course.id}/feedback`} className="btn btn--ghost btn--large">
            Leave feedback
          </Link>
        </div>
      </div>

      <section className="course-detail__section">
        <h2>What you&apos;ll learn</h2>
        <ul>
          {course.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="course-detail__section">
        <h2>Modules</h2>
        <ol>
          {course.modules.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </div>
  )
}
