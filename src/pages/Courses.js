import React from 'react';
import { useNavigate } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import './Courses.css';

function Courses() {
  const navigate = useNavigate();

  const handleBuyNow = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  const handleFeedback = (courseId) => {
    navigate(`/feedback/${courseId}`);
  };

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1>Life Coaching Courses</h1>
        <p>Transform your life and career with our premium coaching programs</p>
      </div>
      
      <div className="courses-container">
        {coursesData.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-image">
              <img src={course.image} alt={course.title} />
              <span className="course-level">{course.level}</span>
            </div>
            
            <div className="course-content">
              <h2>{course.title}</h2>
              <p className="course-description">{course.description}</p>
              
              <div className="course-info">
                <span className="course-duration">
                  <i className="icon">⏱️</i> {course.duration}
                </span>
                <span className="course-price">${course.price}</span>
              </div>
              
              <div className="course-highlights">
                <h3>What you'll learn:</h3>
                <ul>
                  {course.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>
              
              <div className="course-actions">
                <button 
                  className="btn btn-primary" 
                  onClick={() => handleBuyNow(course.id)}
                >
                  Buy Now
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => handleFeedback(course.id)}
                >
                  Leave Feedback
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
