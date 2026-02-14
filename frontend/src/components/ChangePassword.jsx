import { useState } from 'react'
import axios from 'axios'

const API_URL = 'https://ins-0tqm.onrender.com'

function ChangePassword() {
  const [formData, setFormData] = useState({ 
    current_password: '', 
    new_password: '',
    confirm_password: ''
  })

  const getAuthHeader = () => {
    const token = localStorage.getItem('token')
    return { headers: { Authorization: `Bearer ${token}` } }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.new_password !== formData.confirm_password) {
      alert('New passwords do not match!')
      return
    }

    if (formData.new_password.length < 6) {
      alert('Password must be at least 6 characters long')
      return
    }

    try {
      await axios.put(`${API_URL}/change-password`, {
        current_password: formData.current_password,
        new_password: formData.new_password
      }, getAuthHeader())
      
      setFormData({ current_password: '', new_password: '', confirm_password: '' })
      alert('Password changed successfully!')
    } catch (error) {
      alert(error.response?.data?.detail || 'Error changing password')
    }
  }

  return (
    <div className="section">
      <h2>Change Password</h2>
      
      <form onSubmit={handleSubmit} className="form auth-form">
        <input
          type="password"
          placeholder="Current Password"
          value={formData.current_password}
          onChange={(e) => setFormData({ ...formData, current_password: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="New Password"
          value={formData.new_password}
          onChange={(e) => setFormData({ ...formData, new_password: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={formData.confirm_password}
          onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
          required
        />
        <button type="submit">Change Password</button>
      </form>
    </div>
  )
}

export default ChangePassword
