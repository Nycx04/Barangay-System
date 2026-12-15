import { NavLink, useNavigate } from 'react-router-dom'
import './Sidebar.css'

const menus = {
  resident: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/profile', label: 'My Profile' },
    { to: '/request-document', label: 'Document Request' },
    { to: '/my-requests', label: 'Request Tracking' },
    { to: '/complaints', label: 'Complaints' },
    { to: '/announcements', label: 'Announcements' },
  ],
  admin: [
    { to: '/admin/dashboard', label: 'Dashboard' },
    { to: '/admin/residents', label: 'Residents' },
    { to: '/admin/requests', label: 'Document Requests' },
    { to: '/admin/approvals', label: 'Document Approval' },
    { to: '/admin/complaints', label: 'Complaints' },
    { to: '/admin/announcements', label: 'Announcements' },
    { to: '/admin/reports', label: 'Reports' },
    { to: '/admin/staff', label: 'Staff' },
  ],
}

function Sidebar({ role = 'resident' }) {
  const navigate = useNavigate()
  return (
    <nav className="sidebar-nav">
      <div className="sb-title">
        <h2>Barangay Portal</h2>
        <small>{role === 'admin' ? 'Administrator' : 'Resident'}</small>
      </div>
      <div className="sb-links">
        {menus[role].map((m) => (
          <NavLink key={m.to} to={m.to} className="sb-link">
            {m.label}
          </NavLink>
        ))}
      </div>
      <button className="sb-logout" onClick={() => navigate('/')}>Logout</button>
    </nav>
  )
}

export default Sidebar
