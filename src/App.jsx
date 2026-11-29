import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import EarthIntro from './components/intro/EarthIntro'
import { useIntroController } from './hooks/useIntroController'
import { IntroContext } from './context/IntroContext'

function App() {
  const { showIntro, completeIntro, skipIntro } = useIntroController()

  return (
    <IntroContext.Provider value={{ showIntro }}>
      <BrowserRouter>
        {showIntro && <EarthIntro onComplete={completeIntro} onSkip={skipIntro} />}
        <AppRoutes />
      </BrowserRouter>
    </IntroContext.Provider>
  )
}

export default App
