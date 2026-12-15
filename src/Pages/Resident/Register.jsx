import { useNavigate, Link } from 'react-router-dom'
import Field from '../../components/Field'
import './Login.css'

function Register() {
  const navigate = useNavigate()
  const submit = (e) => { e.preventDefault(); navigate('/') }

  return (
    <div className="login-container">
      <div className="login-box wide">
        <div className="login-header">
          <h2>Create a Resident Account</h2>
          <p>Fill in your personal information to register.</p>
        </div>

        <form onSubmit={submit}>
          <div className="form-grid">
            <Field label="First name" placeholder="Maria" required />
            <Field label="Middle name" placeholder="Reyes" />
            <Field label="Last name" placeholder="Santos" required />
            <Field label="Birthdate" type="date" required />
            <Field label="Sex" options={['Female', 'Male']} />
            <Field label="Civil status" options={['Single', 'Married', 'Widowed', 'Separated']} />
            <Field label="Email" type="email" placeholder="name@email.com" required />
            <Field label="Contact number" placeholder="09XX XXX XXXX" required />
            <Field label="Home address" className="full" placeholder="House no., street" required />
            <Field label="Purok" options={['Purok 1', 'Purok 2', 'Purok 3', 'Purok 4']} />
            <Field label="Household number (optional)" placeholder="HH-0000" />
            <Field label="Username" required />
            <Field label="Password" type="password" required />
            <Field label="Confirm password" type="password" required />
          </div>
          <div className="form-actions">
            <Link to="/" className="btn outline">Back to login</Link>
            <button type="submit" className="btn">Create account</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register
