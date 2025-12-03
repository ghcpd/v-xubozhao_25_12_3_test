import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>© {new Date().getFullYear()} Million Dollar Connection Program</span>
        <span className="footer__tagline">Elevate your mindset. Scale your impact.</span>
      </div>
    </footer>
  )
}
