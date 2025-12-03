import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Million Dollar Connection</h1>
          <h2 className="hero-subtitle">Transform Your Life Through Elite Coaching</h2>
          <p className="hero-description">
            Unlock your potential with world-class life coaching programs designed to help you 
            build meaningful connections, achieve your goals, and create the life you deserve.
          </p>
          <div className="hero-actions">
            <button className="btn btn-hero-primary" onClick={() => navigate('/courses')}>
              Explore Courses
            </button>
            <button className="btn btn-hero-secondary" onClick={() => navigate('/about')}>
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-placeholder">
            🎯
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose Our Programs?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Expert Coaching</h3>
            <p>Learn from industry-leading coaches with proven track records of success.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Proven Results</h3>
            <p>Join thousands of successful graduates who have transformed their lives.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💎</div>
            <h3>Premium Content</h3>
            <p>Access exclusive materials, frameworks, and strategies used by top performers.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Lifetime Community</h3>
            <p>Connect with like-minded individuals and build your million-dollar network.</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Students Enrolled</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">Success Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Expert Coaches</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Life?</h2>
          <p>Start your journey today and join the Million Dollar Connection community.</p>
          <button className="btn btn-cta" onClick={() => navigate('/courses')}>
            View All Courses
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
