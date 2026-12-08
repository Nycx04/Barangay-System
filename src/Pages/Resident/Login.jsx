import { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

function Login() {

    const [role, setRole] = useState('resident');
    const navigate = useNavigate();

    return (
        <div className="login-container">

            <div className="login-box">

                <div className="login-header">
                    <h2>Barangay Management System</h2>
                    <p>Welcome! Please select your account type.</p>
                </div>

                <div className="login-form">

                    <label>Login as</label>

                    <div className="role-selection">

                        <button
                            className={role === 'resident' ? 'role-btn active' : 'role-btn'}
                            onClick={() => setRole('resident')}
                        >
                            Resident
                        </button>

                        <button
                            className={role === 'admin' ? 'role-btn active' : 'role-btn'}
                            onClick={() => setRole('admin')}
                        >
                            Admin
                        </button>

                    </div>

                    <label>Email or Username</label>
                    <input
                        type="text"
                        placeholder="Enter your email or username"
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                    />

                    <div className="forgot-password">
                        <a href="#">Forgot password?</a>
                    </div>

                    <button className="login-btn" onClick={() => navigate("/Dashboard")}>
                        Login as {role === 'resident' ? 'Resident' : 'Admin'}
                    </button>

                    <div className="register-link">
                        <p>
                            Don't have an account? <a href="#">Register as a Resident</a>
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
