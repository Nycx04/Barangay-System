import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './Layout/Layout'

// Resident pages
import Login from './Pages/Resident/Login'
import Register from './Pages/Resident/Register'
import ForgotPassword from './Pages/Resident/ForgotPassword'
import Dashboard from './Pages/Resident/Dashboard'
import Profile from './Pages/Resident/Profile'
import RequestDocument from './Pages/Resident/RequestDocument'
import MyRequests from './Pages/Resident/MyRequests'
import Complaints from './Pages/Resident/Complaints'
import Announcements from './Pages/Resident/Announcements'

// Admin pages
import AdminDashboard from './Pages/Admin/AdminDashboard'
import ResidentManagement from './Pages/Admin/ResidentManagement'
import DocumentRequests from './Pages/Admin/DocumentRequests'
import DocumentApproval from './Pages/Admin/DocumentApproval'
import ComplaintManagement from './Pages/Admin/ComplaintManagement'
import AnnouncementManagement from './Pages/Admin/AnnouncementManagement'
import Reports from './Pages/Admin/Reports'
import StaffManagement from './Pages/Admin/StaffManagement'

function App() {
  return (
    <Routes>
      {/* Public pages (no sidebar) */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Resident side (sidebar layout) */}
      <Route element={<Layout role="resident" />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/request-document" element={<RequestDocument />} />
        <Route path="/my-requests" element={<MyRequests />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/announcements" element={<Announcements />} />
      </Route>

      {/* Admin side (same layout, admin menu) */}
      <Route path="/admin" element={<Layout role="admin" />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="residents" element={<ResidentManagement />} />
        <Route path="requests" element={<DocumentRequests />} />
        <Route path="approvals" element={<DocumentApproval />} />
        <Route path="complaints" element={<ComplaintManagement />} />
        <Route path="announcements" element={<AnnouncementManagement />} />
        <Route path="reports" element={<Reports />} />
        <Route path="staff" element={<StaffManagement />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
