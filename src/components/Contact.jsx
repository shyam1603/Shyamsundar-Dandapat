import { Github, Linkedin, Mail, Phone, Send, MapPin } from 'lucide-react'
import { useState } from 'react'
import { personal } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Contact.css'

export default function Contact() {
  const headerRef = useReveal()
  const formRef = useReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="reveal" ref={headerRef}>
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            Open to internships, collaborations, and exciting opportunities. Reach out anytime!
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card glass-card">
              <Mail size={22} />
              <div>
                <p className="contact-label">Email</p>
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </div>
            </div>
            <div className="contact-card glass-card">
              <Phone size={22} />
              <div>
                <p className="contact-label">Phone</p>
                <a href={`tel:${personal.phone}`}>{personal.phone}</a>
              </div>
            </div>
            <div className="contact-card glass-card">
              <MapPin size={22} />
              <div>
                <p className="contact-label">Location</p>
                <p>{personal.location}</p>
              </div>
            </div>
            <div className="contact-socials">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="glass-card">
                <Github size={22} />
                <span>GitHub</span>
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card">
                <Linkedin size={22} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <form className="contact-form glass-card reveal" ref={formRef} onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                required
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Tell me about an opportunity or project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary form-submit">
              <Send size={18} />
              {sent ? 'Opening Email...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
