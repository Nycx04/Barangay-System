import { useState } from 'react'
import { Link } from 'react-router-dom'
import Field from '../../components/Field'
import './Login.css'

function ForgotPassword() {
  const [sent, setSent] = useState(false)

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h2>Forgot your password?</h2>
          <p>Enter your email and we will send a reset link.</p>
        </div>

        {sent ? (
          <div className="success">If that email is registered, a reset link has been sent. Please check your inbox.</div>
        ) : (
          <form className="login-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <Field label="Email" type="email" placeholder="name@email.com" required />
            <button type="submit" className="login-btn">Send reset link</button>
          </form>
        )}

        <div className="register-link" style={{ marginTop: 16 }}>
          <Link to="/">Back to login</Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
