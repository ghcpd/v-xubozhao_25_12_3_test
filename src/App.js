import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseLanding from './pages/CourseLanding';
import Feedback from './pages/Feedback';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:id" element={<CourseLanding />} />
            <Route path="/feedback/:id" element={<Feedback />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer-content">
            <p>&copy; 2025 Million Dollar Connection. All rights reserved.</p>
            <p>Transforming lives through elite coaching and meaningful connections.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
