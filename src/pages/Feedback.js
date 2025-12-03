import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import './Feedback.css';

function Feedback() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === parseInt(id));

  const [feedbackData, setFeedbackData] = useState({
    name: '',
    email: '',
    rating: 5,
    category: 'general',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!course) {
    return (
      <div className="feedback-page">
        <div className="error-message">
          <h2>Course not found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/courses')}>
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this to a backend API
    console.log('Feedback submitted:', { course: course.title, ...feedbackData });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="feedback-page">
        <div className="success-container">
          <div className="success-icon">✓</div>
          <h2>Thank You for Your Feedback!</h2>
          <p>Your feedback for <strong>{course.title}</strong> has been submitted successfully.</p>
          <p>We appreciate you taking the time to help us improve our courses.</p>
          <div className="success-actions">
            <button className="btn btn-primary" onClick={() => navigate('/courses')}>
              Back to Courses
            </button>
            <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
              Submit More Feedback
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-page">
      <div className="feedback-container">
        <div className="feedback-header">
          <h1>Course Feedback</h1>
          <div className="course-reference">
            <img src={course.image} alt={course.title} />
            <div className="course-info">
              <h2>{course.title}</h2>
              <p>{course.description}</p>
            </div>
          </div>
        </div>

        <div className="feedback-form-wrapper">
          <p className="form-intro">
            We value your feedback! Please share your experience with this course to help us improve
            and assist other students in making informed decisions.
          </p>

          <form onSubmit={handleSubmit} className="feedback-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={feedbackData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={feedbackData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="rating">Overall Rating *</label>
                <select
                  id="rating"
                  name="rating"
                  value={feedbackData.rating}
                  onChange={handleInputChange}
                  required
                >
                  <option value="5">⭐⭐⭐⭐⭐ Excellent (5 stars)</option>
                  <option value="4">⭐⭐⭐⭐ Very Good (4 stars)</option>
                  <option value="3">⭐⭐⭐ Good (3 stars)</option>
                  <option value="2">⭐⭐ Fair (2 stars)</option>
                  <option value="1">⭐ Poor (1 star)</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="category">Feedback Category *</label>
                <select
                  id="category"
                  name="category"
                  value={feedbackData.category}
                  onChange={handleInputChange}
                  required
                >
                  <option value="general">General Feedback</option>
                  <option value="content">Course Content</option>
                  <option value="instructor">Instructor</option>
                  <option value="platform">Platform/Technical</option>
                  <option value="value">Value for Money</option>
                  <option value="suggestion">Suggestion</option>
                  <option value="complaint">Complaint</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Feedback *</label>
              <textarea
                id="message"
                name="message"
                value={feedbackData.message}
                onChange={handleInputChange}
                required
                rows="8"
                placeholder="Please share your thoughts about the course. What did you like? What could be improved?"
              />
              <span className="char-count">{feedbackData.message.length} characters</span>
            </div>

            <div className="form-notice">
              <p>
                📝 <strong>Note:</strong> Your feedback helps us improve our courses and assists 
                other students. If you're willing, we may display your feedback (with your name) 
                on our website to help others.
              </p>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/courses')}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Submit Feedback
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Feedback;
