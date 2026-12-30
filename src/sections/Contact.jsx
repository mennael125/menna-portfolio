import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'
import { Brand } from '../components/Navigation'
import { Title } from '../components/Scene'

function CopyEmail() {
  const [message, setMessage] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('Copied!')
    } catch {
      const selection = window.getSelection()
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email-address'))
      selection.removeAllRanges()
      selection.addRange(range)
      setMessage('Select Copy to copy the address')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 2400)
  }
  return (
    <div className="email-copy">
      <button type="button" className="icon-button" aria-label="Copy email address" title="Copy email address" onClick={copy}>
        {message === 'Copied!' ? <Check size={17} /> : <Copy size={17} />}
      </button>
      <span role="status">{message}</span>
    </div>
  )
}

export default function Contact() {
  return (
    <footer className="contact" aria-labelledby="contact-title">
      <div className="shell contact-content">
        <div>
          <Title id="contact">Let’s talk</Title>
          <p>Send me your design, a link to your site or a brief description of what you need.</p>
        </div>
        <div className="contact-actions">
          <div className="email-line">
            <a href={'mailto:' + profile.email}><Mail size={21} /><span id="email-address">{profile.email}</span></a>
            <CopyEmail />
          </div>
          <a className="button primary" href={profile.whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={20} /> WhatsApp <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <div className="footer-bar">
        <div className="shell footer-content">
          <Brand />
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </div>
    </footer>
  )
}
