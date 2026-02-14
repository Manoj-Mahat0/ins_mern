import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const API_URL = 'https://ins-0tqm.onrender.com'

function Auth({ setIsAuthenticated, setUsername, setUserRole }) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'user' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (isLogin) {
        const response = await axios.post(`${API_URL}/login`, {
          email: formData.email,
          password: formData.password
        })
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('username', response.data.username)
        localStorage.setItem('role', response.data.role)
        setIsAuthenticated(true)
        setUsername(response.data.username)
        setUserRole(response.data.role)
        
        if (response.data.role === 'admin') {
          navigate('/admin')
        } else {
          navigate('/student')
        }
      } else {
        await axios.post(`${API_URL}/register`, formData)
        alert('Registration successful! Please login.')
        setIsLogin(true)
      }
      setFormData({ username: '', email: '', password: '', role: 'user' })
    } catch (error) {
      alert(error.response?.data?.detail || 'Error occurred')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-hero">
          <h1>
            <span>📚</span>
            Student Task Manager
          </h1>
          <p>Manage students and assign tasks efficiently</p>
          
          <ul className="feature-list">
            <li>Student Management</li>
            <li>Task Assignment</li>
            <li>Progress Tracking</li>
            <li>Role-based Access</li>
          </ul>
        </div>

        <div className="auth-form-section">
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="auth-subtitle">
            {isLogin ? 'Login to access your dashboard' : 'Register to get started'}
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <>
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    required
                  >
                    <option value="user">Student</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </>
            )}
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              {isLogin ? 'Login' : 'Register'}
            </button>
          </form>

          
        </div>
      </div>
    </div>
  )
}

export default Auth
