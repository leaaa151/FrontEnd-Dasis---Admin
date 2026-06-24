import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Input from '../../components/Input/Input.jsx'
import Button from '../../components/Button/Button.jsx'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLogin = () => {
    navigate('/dashboard')
  }

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h1 className="auth-title">Welcome back!</h1>
        <div className="auth-fields">
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <Button fullWidth onClick={handleLogin}>Log In</Button>
        <div className="auth-divider">
          <span>dont have an account?</span>
        </div>
        <Button fullWidth variant="secondary" onClick={() => navigate('/register')}>
          Register
        </Button>
      </div>
    </div>
  )
}
