import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../../components/Input/Input.jsx'
import Button from '../../components/Button/Button.jsx'
import '../Login/Login.css'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h1 className="auth-title">Welcome!</h1>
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
        <Button fullWidth onClick={() => navigate('/dashboard')}>Register</Button>
        <div className="auth-divider">
          <span>have an account?</span>
        </div>
        <Button fullWidth variant="secondary" onClick={() => navigate('/login')}>
          Log In
        </Button>
      </div>
    </div>
  )
}
