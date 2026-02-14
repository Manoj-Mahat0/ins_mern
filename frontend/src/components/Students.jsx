import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'https://ins-0tqm.onrender.com'

function Students() {
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({ name: '', email: '', course: '' })

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}/students`)
      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${API_URL}/students`, formData)
      setFormData({ name: '', email: '', course: '' })
      fetchStudents()
      alert(response.data.message + '\n\nStudent can now login with:\nEmail: ' + formData.email + '\nPassword: 123456')
    } catch (error) {
      alert(error.response?.data?.detail || 'Error adding student')
    }
  }

  const handleDelete = async (id) => {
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

  return (
    <div className="section">
      <h2>Student Registration (Question 1)</h2>
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Course"
          value={formData.course}
          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
          required
        />
        <button type="submit">Add Student</button>
      </form>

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
                <button onClick={() => handleDelete(student.id)} className="delete-btn">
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

export default Students
