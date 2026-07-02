import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { LaunchSequence } from './components/LaunchSequence'
import { Nav } from './components/Nav'
import { RocketProgress } from './components/RocketProgress'
import { Starfield } from './components/Starfield'
import type { StarfieldHandle } from './components/Starfield'
import { LaunchContext } from './context/launch'
import { prefersReducedMotion } from './lib/effects'
import { Crew } from './pages/Crew'
import { Home } from './pages/Home'
import { MissionDetail } from './pages/MissionDetail'
import { MissionLog } from './pages/MissionLog'
import { Transmit } from './pages/Transmit'

function shouldRunLaunch(): boolean {
  if (prefersReducedMotion()) return false
  try {
    return sessionStorage.getItem('mc_launch_done') !== '1'
  } catch {
    return true
  }
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [launching, setLaunching] = useState(shouldRunLaunch)
  const [heroVisible, setHeroVisible] = useState(() => !shouldRunLaunch())
  const starfield = useRef<StarfieldHandle>(null)
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <LaunchContext.Provider value={{ heroVisible }}>
        <div className="min-h-dvh bg-ink text-cream font-display flex flex-col">
          <Starfield ref={starfield} />
          <RocketProgress hidden={launching} />

          {launching && (
            <LaunchSequence
              onArrive={() => {
                setHeroVisible(true)
                starfield.current?.warp()
              }}
              onDone={() => setLaunching(false)}
            />
          )}

          <Nav />
          <ScrollToTop />

          <main className="flex-1 relative z-1">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/missions" element={<MissionLog />} />
                <Route path="/missions/:slug" element={<MissionDetail />} />
                <Route path="/crew" element={<Crew />} />
                <Route path="/transmit" element={<Transmit />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </main>

          <Footer />
        </div>
      </LaunchContext.Provider>
    </MotionConfig>
  )
}
