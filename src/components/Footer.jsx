import { Heart } from 'lucide-react'
import { personal } from '../data/portfolio'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} <strong>{personal.name}</strong>. Built with React & passion.
        </p>
        <p className="footer-tagline">
          Made with <Heart size={14} className="heart" /> in Kolkata
        </p>
      </div>
    </footer>
  )
}
