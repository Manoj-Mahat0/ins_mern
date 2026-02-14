import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'https://ins-0tqm.onrender.com'

function StudentDashboard({ username, onLogout }) {
  const [tasks, setTasks] = useState([])
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ 
    current_password: '', 
    new_password: '',
    confirm_password: ''
  })
  const [stats, setStats] = useState({ pending: 0, inProgress: 0, completed: 0 })

  useEffect(() => {
    fetchMyTasks()
  }, [])

  useEffect(() => {
    const pending = tasks.filter(t => t.status === 'pending').length
    const inProgress = tasks.filter(t => t.status === 'in-progress').length
    const completed = tasks.filter(t => t.status === 'completed').length
    setStats({ pending, inProgress, completed })
  }, [tasks])

  const getAuthHeader = () => {
    const token = localStorage.getItem('token')
    return { headers: { Authorization: `Bearer ${token}` } }
  }

  const fetchMyTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/student/my-tasks`, getAuthHeader())
      setTasks(response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.put(`${API_URL}/student/my-tasks/${id}?status=${newStatus}`, {}, getAuthHeader())
      fetchMyTasks()
    } catch (error) {
      alert('Error updating task')
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      alert('New passwords do not match!')
      return
    }

    try {
      await axios.put(`${API_URL}/change-password`, {
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password
      }, getAuthHeader())
      
      setPasswordForm({ current_password: '', new_password: '', confirm_password: '' })
      setShowPasswordModal(false)
      alert('Password changed successfully!')
    } catch (error) {
      alert(error.response?.data?.detail || 'Error changing password')
    }
  }

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>📚 Student Dashboard</h2>
        </div>
        <div className="nav-user">
          <span className="user-name">👤 {username}</span>
          <button onClick={() => setShowPasswordModal(true)} className="btn-secondary">
            Change Password
          </button>
          <button onClick={onLogout} className="btn-logout">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{stats.pending}</h3>
              <p>Pending Tasks</p>
            </div>
          </div>
          <div className="stat-card in-progress">
            <div className="stat-icon">🔄</div>
            <div className="stat-info">
              <h3>{stats.inProgress}</h3>
              <p>In Progress</p>
            </div>
          </div>
          <div className="stat-card completed">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.completed}</h3>
              <p>Completed</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>My Tasks ({tasks.length})</h3>
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>📭 No tasks assigned yet</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Assigned Date</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id}>
                      <td><strong>{task.title}</strong></td>
                      <td>{task.description}</td>
                      <td>
                        <select 
                          value={task.status} 
                          onChange={(e) => handleStatusUpdate(task.id, e.target.value)}
                          className={`status-badge status-${task.status}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </td>
                      <td>{new Date(task.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Change Password</h3>
            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordForm.current_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={passwordForm.new_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  value={passwordForm.confirm_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowPasswordModal(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">Change Password</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentDashboard
