import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import CourseCheckout from './pages/CourseCheckout'
import Feedback from './pages/Feedback'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main">
        <div className="app-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            <Route path="/courses/:courseId/buy" element={<CourseCheckout />} />
            <Route path="/courses/:courseId/feedback" element={<Feedback />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="*" element={<h1>Page not found</h1>} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
