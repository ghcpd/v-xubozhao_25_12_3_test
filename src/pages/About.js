import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About Million Dollar Connection</h1>
        <p className="about-subtitle">
          Empowering individuals to build transformative relationships and achieve extraordinary success
        </p>
      </section>

      <section className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            At Million Dollar Connection, we believe that success is built on meaningful relationships 
            and continuous personal growth. Our mission is to provide world-class life coaching programs 
            that empower individuals to unlock their full potential, build lasting connections, and 
            create the life they've always envisioned.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded with a vision to transform lives through the power of coaching and connection, 
            Million Dollar Connection has grown from a single coaching practice to a comprehensive 
            platform serving thousands of students worldwide. Our programs combine proven methodologies, 
            cutting-edge insights, and practical strategies that deliver real results.
          </p>
        </div>

        <div className="about-section">
          <h2>What We Offer</h2>
          <div className="offerings-grid">
            <div className="offering-item">
              <div className="offering-icon">📚</div>
              <h3>Comprehensive Courses</h3>
              <p>Structured programs covering all aspects of personal and professional development</p>
            </div>
            <div className="offering-item">
              <div className="offering-icon">👥</div>
              <h3>Expert Mentorship</h3>
              <p>Learn from coaches who have helped thousands achieve their goals</p>
            </div>
            <div className="offering-item">
              <div className="offering-icon">🌐</div>
              <h3>Global Community</h3>
              <p>Connect with ambitious individuals from around the world</p>
            </div>
            <div className="offering-item">
              <div className="offering-icon">🎯</div>
              <h3>Practical Tools</h3>
              <p>Actionable frameworks and resources you can implement immediately</p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Our Values</h2>
          <div className="values-list">
            <div className="value-item">
              <strong>Excellence:</strong> We strive for excellence in everything we do, from course 
              content to student support.
            </div>
            <div className="value-item">
              <strong>Integrity:</strong> We operate with honesty, transparency, and ethical practices 
              at all times.
            </div>
            <div className="value-item">
              <strong>Growth:</strong> We believe in continuous learning and improvement for ourselves 
              and our students.
            </div>
            <div className="value-item">
              <strong>Connection:</strong> We foster meaningful relationships that lead to mutual 
              success and fulfillment.
            </div>
          </div>
        </div>

        <div className="about-section cta-section">
          <h2>Join Our Community</h2>
          <p>
            Ready to invest in yourself and transform your life? Explore our courses and start your 
            journey to building million-dollar connections today.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
