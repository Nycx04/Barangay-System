import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import './Layout.css'

function Layout({ role }) {
  return (
    <div className="Parent-box">
      <div className="sidebar">
        <Sidebar role={role} />
      </div>
      <main className="outlet">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
