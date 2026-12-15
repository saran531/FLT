import { lazy, Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { useIntroController } from './hooks/useIntroController'
import { IntroContext } from './context/IntroContext'
import GlobalLightTrailCursor from './components/effects/GlobalLightTrailCursor'

const EarthIntro = lazy(() => import('./components/intro/EarthIntro'))

function App() {
  const { showIntro, completeIntro, skipIntro } = useIntroController()

  return (
    <IntroContext.Provider value={{ showIntro }}>
      <BrowserRouter>
        <GlobalLightTrailCursor paused={showIntro} />
        {showIntro && (
          <Suspense fallback={null}>
            <EarthIntro onComplete={completeIntro} onSkip={skipIntro} />
          </Suspense>
        )}
        <AppRoutes />
      </BrowserRouter>
    </IntroContext.Provider>
  )
}

export default App
