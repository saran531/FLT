import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import EarthIntro from './components/intro/EarthIntro'
import { useIntroController } from './hooks/useIntroController'

function App() {
  const { showIntro, completeIntro, skipIntro } = useIntroController()

  return (
    <BrowserRouter>
      {showIntro && <EarthIntro onComplete={completeIntro} onSkip={skipIntro} />}
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
