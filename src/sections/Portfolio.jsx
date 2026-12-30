import { useLayoutEffect } from 'react'
import { sections } from '../data/profile'
import About from './About'
import Experience from './Experience'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'
import { Scene } from '../components/Scene'
import '../styles/sections.css'
import '../styles/projects.css'
import '../styles/contact.css'

const content = { About, Experience, Skills, Projects }

export default function Portfolio() {
  useLayoutEffect(() => {
    // Restore deep links if the target was not mounted when the browser navigated.
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      {sections.slice(1).map(name => {
        const Section = content[name]
        return <Scene key={name} name={name.toLowerCase()}><Section /></Scene>
      })}
      <Scene name="contact"><Contact /></Scene>
    </>
  )
}
