import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import Seo from '../seo/Seo'
import RouteInsights from '../seo/RouteInsights'
import UniverseStage from '../../universe/UniverseStage'
import UniverseTransition from '../../universe/UniverseTransition'

function MainLayout() {
  return (
    <div className="app-shell">
      <UniverseStage />
      <ScrollToTop />
      <Seo />
      <Header />
      <main className="main-content">
        <Outlet />
        <RouteInsights />
      </main>
      <Footer />
      <UniverseTransition />
    </div>
  )
}

export default MainLayout
