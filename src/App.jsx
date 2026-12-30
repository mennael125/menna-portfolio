import { Scene } from './components/Scene'
import './styles/motion.css'
import { lazy, Suspense } from 'react'
import Navigation from './components/Navigation'
import Hero from './sections/Hero'

const Portfolio = lazy(() => import('./sections/Portfolio'))

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Navigation />
      <main id="main">
        <Scene name="home"><Hero /></Scene>
        <Suspense fallback={<div className="loading" role="status">Loading portfolio…</div>}>
          <Portfolio />
        </Suspense>
      </main>
    </>
  )
}
