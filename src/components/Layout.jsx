import { Outlet } from 'react-router'
import Navigation from './Navigation.jsx'
import './Layout.css'

function Layout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <span className="layout__brand">Planer seansów</span>
        <Navigation />
      </header>
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
