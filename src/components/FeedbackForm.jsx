import { useState } from 'react'
import './FeedbackForm.css'

export default function FeedbackForm({ courseId, onSubmit }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    onSubmit?.({
      courseId,
      name: name || 'Anonymous',
      rating: Number(rating),
      message: message.trim(),
      date: new Date().toISOString(),
    })
    setSubmitted(true)
    setMessage('')
    setName('')
    setRating(5)
    setTimeout(() => setSubmitted(false), 2500)
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <div className="feedback-form__row">
        <label>
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label>
          Rating
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Feedback
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="What did you learn? What could improve?"
          required
        />
      </label>
      <button className="btn" type="submit">
        Submit feedback
      </button>
      {submitted && <p className="feedback-form__success">Thanks for your feedback!</p>}
    </form>
  )
}
