import courses from '../data/courses'
import CourseCard from '../components/CourseCard'
import './Courses.css'

export default function Courses() {
  return (
    <div className="courses">
      <header className="page-header">
        <h1>Courses</h1>
        <p>Choose the program that best matches your growth edge.</p>
      </header>
      <div className="courses__grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
