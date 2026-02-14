import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'https://ins-0tqm.onrender.com'

function ProtectedTasks() {
  const [tasks, setTasks] = useState([])
  const [formData, setFormData] = useState({ title: '', description: '', status: 'pending' })

  useEffect(() => {
    fetchTasks()
  }, [])

  const getAuthHeader = () => {
    const token = localStorage.getItem('token')
    return { headers: { Authorization: `Bearer ${token}` } }
  }

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/protected/tasks`, getAuthHeader())
      setTasks(response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/protected/tasks`, formData, getAuthHeader())
      setFormData({ title: '', description: '', status: 'pending' })
      fetchTasks()
      alert('Task added successfully!')
    } catch (error) {
      alert('Error adding task')
    }
  }

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.put(`${API_URL}/protected/tasks/${id}?status=${newStatus}`, {}, getAuthHeader())
      fetchTasks()
    } catch (error) {
      alert('Error updating task')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_URL}/protected/tasks/${id}`, getAuthHeader())
        fetchTasks()
        alert('Task deleted successfully!')
      } catch (error) {
        alert('Error deleting task')
      }
    }
  }

  return (
    <div className="section">
      <h2>My Protected Tasks (Question 3)</h2>
      <p className="info">Only you can see and manage these tasks</p>
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Task Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
        <button type="submit">Add Task</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <select 
                  value={task.status} 
                  onChange={(e) => handleStatusUpdate(task.id, e.target.value)}
                  className="status-select"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </td>
              <td>
                <button onClick={() => handleDelete(task.id)} className="delete-btn">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProtectedTasks
