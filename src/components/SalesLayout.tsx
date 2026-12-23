import { Link, Outlet } from 'react-router-dom'
import Container from './Container'
import CourseButton from './CourseButton'
import Footer from './Footer'
import { config } from '../config'

// Página de venta: sin menú, con una sola acción siempre a mano.
export default function SalesLayout() {
  return <div className="site-shell sales-shell"><a className="skip-link" href="#content">Saltar al contenido</a>
    <header className="site-header"><Container className="nav-wrap"><Link to="/" className="brand" aria-label="Neuracode, inicio"><img src={config.brand.logoSrc} alt="Neuracode" width="400" height="140" /></Link><CourseButton className="sales-top" /></Container></header>
    <main id="content"><Outlet /></main><Footer />
    <div className="sales-bar"><CourseButton /></div>
  </div>
}
