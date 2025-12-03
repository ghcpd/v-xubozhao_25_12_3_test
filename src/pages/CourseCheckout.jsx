import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCourseById } from '../data/courses'
import { formatCurrency } from '../utils/formatCurrency'
import './CourseCheckout.css'

export default function CourseCheckout() {
  const { courseId } = useParams()
  const course = getCourseById(courseId)
  const [submitted, setSubmitted] = useState(false)

  if (!course) {
    return (
      <div className="checkout">
        <h1>Course not found</h1>
        <Link to="/courses" className="btn">
          Back to courses
        </Link>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="checkout">
      <header className="page-header">
        <h1>Checkout</h1>
        <p>
          Complete your purchase for <strong>{course.title}</strong> —{' '}
          {formatCurrency(course.price)}
        </p>
      </header>

      <div className="checkout__layout">
        <form className="checkout__form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input name="name" required placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required placeholder="you@example.com" />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" placeholder="+1 (555) 123-4567" />
          </label>
          <button className="btn" type="submit">
            Proceed to payment
          </button>
          {submitted && (
            <p className="checkout__success">
              Thanks! We&apos;ll reach out with payment details and next steps.
            </p>
          )}
        </form>
        <aside className="checkout__summary">
          <h2>Order summary</h2>
          <ul>
            <li>
              <span>Course</span>
              <span>{course.title}</span>
            </li>
            <li>
              <span>Price</span>
              <span>{formatCurrency(course.price)}</span>
            </li>
            <li>
              <span>Duration</span>
              <span>{course.duration}</span>
            </li>
            <li>
              <span>Level</span>
              <span>{course.level}</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  )
}
