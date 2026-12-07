import { useRef } from 'react'
import { gsap, useGSAP, goTo } from '../lib/motion'
import Wave from './Wave'
import { profile } from '../data'
import Brand from './Brand'

export default function Contact() {
  const root = useRef(null)
  useGSAP(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' } })
    tl.from('.ct-card', { y: 80, scale: 0.94, opacity: 0, duration: 1.1 })
      .from('.ct-form', { y: 30, opacity: 0, duration: 0.9 }, 0.25)
      .from('.ct-copy > *', { y: 30, opacity: 0, stagger: 0.08, duration: 0.9 }, 0.3)
  }, { scope: root })
  const send = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name')).trim()
    const email = String(formData.get('email')).trim()
    const message = String(formData.get('message')).trim()
    const subject = `Portfolio message from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    const composeUrl = new URL('https://mail.google.com/mail/')
    composeUrl.searchParams.set('view', 'cm')
    composeUrl.searchParams.set('fs', '1')
    composeUrl.searchParams.set('to', profile.email)
    composeUrl.searchParams.set('su', subject)
    composeUrl.searchParams.set('body', body)
    window.location.href = composeUrl.toString()
  }
  return (
    <section className="contact section tint" id="contact" ref={root}>
      <Wave flip />
      <div className="wrap">
        <div className="ct-card">
          <div className="ct-copy">
            <h2 className="h2">Let’s be<br />friends!</h2>
            <p>Hiring, collaborating or just want to say hi? My inbox is always open, and I usually reply within a day.</p>
          </div>
          <div className="ct-media">
            <form className="ct-form" onSubmit={send}>
              <label>
                Name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Message
                <textarea name="message" rows="4" required />
              </label>
              <button className="btn btn-white" type="submit">Send message ✉</button>
            </form>
          </div>
        </div>
        <footer className="foot">
          <span>© {new Date().getFullYear()} {profile.full}</span>
          <nav className="foot-socials" aria-label="Social profiles">
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`} aria-label="Email Tanuja" title={profile.email}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
              <Brand name="github" size={22} mono />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.4a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4ZM4.5 10h2v8h-2zm4 0h1.9v1.1c.4-.7 1.2-1.3 2.5-1.3 2.5 0 3 1.6 3 3.7V18h-2v-4c0-1-.1-2.2-1.5-2.2-1.4 0-1.7 1-1.7 2.1v4H8.5z" /></svg>
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode" title="LeetCode">
              <Brand name="leetcode" size={22} mono />
            </a>
          </nav>
          <button onClick={() => goTo('#top')}>Back to top ↑</button>
        </footer>
      </div>
    </section>
  )
}
