import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [role, setRole] = useState('resident')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate(role === 'resident' ? '/dashboard' : '/admin/dashboard')
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h2>Barangay Management System</h2>
          <p>Welcome! Please select your account type.</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <label>Login as</label>
          <div className="role-selection">
            <button type="button" className={role === 'resident' ? 'role-btn active' : 'role-btn'} onClick={() => setRole('resident')}>Resident</button>
            <button type="button" className={role === 'admin' ? 'role-btn active' : 'role-btn'} onClick={() => setRole('admin')}>Admin</button>
          </div>

          <label>Email or Username</label>
          <input type="text" placeholder="Enter your email or username" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <div className="forgot-password">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button type="submit" className="login-btn">
            Login as {role === 'resident' ? 'Resident' : 'Admin'}
          </button>

          {role === 'resident' && (
            <div className="register-link">
              <p>Don't have an account? <Link to="/register">Register as a Resident</Link></p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default Login
