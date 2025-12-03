import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import './CourseLanding.css';

function CourseLanding() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'credit-card'
  });

  const [purchaseComplete, setPurchaseComplete] = useState(false);

  if (!course) {
    return (
      <div className="course-landing">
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
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would process the payment here
    console.log('Purchase submitted:', { course: course.title, ...formData });
    setPurchaseComplete(true);
  };

  if (purchaseComplete) {
    return (
      <div className="course-landing">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Purchase Successful!</h2>
          <p>Thank you for enrolling in <strong>{course.title}</strong></p>
          <p>A confirmation email has been sent to {formData.email}</p>
          <div className="success-actions">
            <button className="btn btn-primary" onClick={() => navigate('/courses')}>
              Browse More Courses
            </button>
            <button className="btn btn-secondary" onClick={() => navigate(`/feedback/${course.id}`)}>
              Leave Feedback
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="course-landing">
      <div className="landing-container">
        <div className="course-details">
          <div className="course-hero">
            <img src={course.image} alt={course.title} />
          </div>
          
          <div className="course-info-section">
            <span className="course-badge">{course.level}</span>
            <h1>{course.title}</h1>
            <p className="course-tagline">{course.description}</p>
            
            <div className="course-meta">
              <div className="meta-item">
                <span className="meta-label">Duration:</span>
                <span className="meta-value">{course.duration}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Level:</span>
                <span className="meta-value">{course.level}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Price:</span>
                <span className="meta-value price">${course.price}</span>
              </div>
            </div>

            <div className="course-curriculum">
              <h2>What You'll Learn</h2>
              <ul className="highlights-list">
                {course.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="course-benefits">
              <h2>Course Benefits</h2>
              <ul>
                <li>Lifetime access to course materials</li>
                <li>Certificate of completion</li>
                <li>Access to exclusive community</li>
                <li>30-day money-back guarantee</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="purchase-form-section">
          <div className="purchase-card">
            <h2>Enroll Now</h2>
            <div className="price-display">
              <span className="price-label">Investment:</span>
              <span className="price-amount">${course.price}</span>
            </div>

            <form onSubmit={handleSubmit} className="purchase-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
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
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="form-group">
                <label htmlFor="paymentMethod">Payment Method *</label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  required
                >
                  <option value="credit-card">Credit Card</option>
                  <option value="debit-card">Debit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="bank-transfer">Bank Transfer</option>
                </select>
              </div>

              <button type="submit" className="btn btn-purchase">
                Complete Purchase
              </button>

              <p className="secure-notice">
                🔒 Secure checkout - Your information is protected
              </p>
            </form>

            <div className="guarantee-badge">
              <strong>30-Day Money-Back Guarantee</strong>
              <p>Not satisfied? Get a full refund, no questions asked.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseLanding;
