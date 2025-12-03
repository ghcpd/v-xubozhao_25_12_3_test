import { useMemo, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import courses from '../data/courses'
import FeedbackForm from '../components/FeedbackForm'
import { selectFeedbackForCourse, useFeedback } from '../context/FeedbackContext'
import './Feedback.css'

const useQuery = () => new URLSearchParams(useLocation().search)

export default function Feedback() {
  const { courseId: routeCourseId } = useParams()
  const query = useQuery()
  const initialCourseId = routeCourseId || query.get('courseId') || courses[0]?.id
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourseId)
  const { feedbacks, addFeedback } = useFeedback()

  const course = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) ?? courses[0],
    [selectedCourseId]
  )

  const courseFeedback = selectFeedbackForCourse(feedbacks, course?.id)

  return (
    <div className="feedback-page">
      <header className="page-header">
        <h1>Feedback</h1>
        <p>Share your experience for each program.</p>
      </header>

      <label className="feedback-page__selector">
        Select course
        <select
          value={course?.id}
          onChange={(e) => setSelectedCourseId(e.target.value)}
        >
          {courses.map((c) => (
            <option value={c.id} key={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </label>

      {course && (
        <section className="feedback-page__section">
          <h2>{course.title}</h2>
          <FeedbackForm courseId={course.id} onSubmit={(fb) => addFeedback(course.id, fb)} />
        </section>
      )}

      <section className="feedback-page__section">
        <h2>What others said</h2>
        {courseFeedback.length === 0 && <p>No feedback yet. Be the first!</p>}
        <div className="feedback-list">
          {courseFeedback.map((fb, idx) => (
            <div key={idx} className="feedback-list__item">
              <div className="feedback-list__head">
                <strong>{fb.name}</strong>
                <span>{'★'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}</span>
              </div>
              <p>{fb.message}</p>
              <span className="feedback-list__date">
                {new Date(fb.date).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
