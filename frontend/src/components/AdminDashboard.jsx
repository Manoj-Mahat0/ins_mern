import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'https://ins-0tqm.onrender.com'

function AdminDashboard({ username, onLogout }) {
  const [activeTab, setActiveTab] = useState('students')
  const [students, setStudents] = useState([])
  const [assignedTasks, setAssignedTasks] = useState([])
  const [studentForm, setStudentForm] = useState({ name: '', email: '', course: '' })
  const [taskForm, setTaskForm] = useState({ 
    title: '', 
    description: '', 
    student_id: '',
    status: 'pending' 
  })
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ 
    current_password: '', 
    new_password: '',
    confirm_password: ''
  })

  useEffect(() => {
    fetchStudents()
    fetchAssignedTasks()
  }, [])

  const getAuthHeader = () => {
    const token = localStorage.getItem('token')
    return { headers: { Authorization: `Bearer ${token}` } }
  }

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}/students`)
      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  const fetchAssignedTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/assigned-tasks`, getAuthHeader())
      setAssignedTasks(response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  const handleAddStudent = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${API_URL}/students`, studentForm)
      setStudentForm({ name: '', email: '', course: '' })
      fetchStudents()
      alert(response.data.message + '\n\nStudent can login with:\nEmail: ' + studentForm.email + '\nPassword: 123456')
    } catch (error) {
      alert(error.response?.data?.detail || 'Error adding student')
    }
  }

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`${API_URL}/students/${id}`)
        fetchStudents()
        alert('Student deleted successfully!')
      } catch (error) {
        alert('Error deleting student')
      }
    }
  }

  const handleAssignTask = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/admin/assign-task`, taskForm, getAuthHeader())
      setTaskForm({ title: '', description: '', student_id: '', status: 'pending' })
      fetchAssignedTasks()
      alert('Task assigned successfully!')
    } catch (error) {
      alert(error.response?.data?.detail || 'Error assigning task')
    }
  }

  const handleUpdateTaskStatus = async (id, newStatus) => {
    try {
      await axios.put(`${API_URL}/admin/assigned-tasks/${id}?status=${newStatus}`, {}, getAuthHeader())
      fetchAssignedTasks()
    } catch (error) {
      alert('Error updating task')
    }
  }

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_URL}/admin/assigned-tasks/${id}`, getAuthHeader())
        fetchAssignedTasks()
        alert('Task deleted successfully!')
      } catch (error) {
        alert('Error deleting task')
      }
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
          <h2>📚 Admin Dashboard</h2>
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
        <div className="tabs">
          <button 
            className={activeTab === 'students' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('students')}
          >
            👥 Students
          </button>
          <button 
            className={activeTab === 'tasks' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('tasks')}
          >
            📋 Assign Tasks
          </button>
        </div>

        {activeTab === 'students' && (
          <div className="tab-content">
            <div className="card">
              <h3>Add New Student</h3>
              <form onSubmit={handleAddStudent} className="inline-form">
                <input
                  type="text"
                  placeholder="Student Name"
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={studentForm.email}
                  onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Course"
                  value={studentForm.course}
                  onChange={(e) => setStudentForm({ ...studentForm, course: e.target.value })}
                  required
                />
                <button type="submit" className="btn-primary">Add Student</button>
              </form>
            </div>

            <div className="card">
              <h3>All Students ({students.length})</h3>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Course</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id}>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.course}</td>
                        <td>
                          <button onClick={() => handleDeleteStudent(student.id)} className="btn-delete">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="tab-content">
            <div className="card">
              <h3>Assign Task to Student</h3>
              <form onSubmit={handleAssignTask} className="inline-form">
                <input
                  type="text"
                  placeholder="Task Title"
                  value={taskForm.title}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                  required
                />
                <select
                  value={taskForm.student_id}
                  onChange={(e) => setTaskForm({ ...taskForm, student_id: e.target.value })}
                  required
                >
                  <option value="">Select Student</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name} ({student.email})
                    </option>
                  ))}
                </select>
                <button type="submit" className="btn-primary">Assign Task</button>
              </form>
            </div>

            <div className="card">
              <h3>Assigned Tasks ({assignedTasks.length})</h3>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Student</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignedTasks.map((task) => (
                      <tr key={task.id}>
                        <td>{task.title}</td>
                        <td>{task.description}</td>
                        <td>{task.student_name}</td>
                        <td>
                          <select 
                            value={task.status} 
                            onChange={(e) => handleUpdateTaskStatus(task.id, e.target.value)}
                            className={`status-badge status-${task.status}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </select>
                        </td>
                        <td>
                          <button onClick={() => handleDeleteTask(task.id)} className="btn-delete">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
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

export default AdminDashboard
