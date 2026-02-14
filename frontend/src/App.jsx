import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Auth from './components/Auth'
import AdminDashboard from './components/AdminDashboard'
import StudentDashboard from './components/StudentDashboard'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [userRole, setUserRole] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedUsername = localStorage.getItem('username')
    const savedRole = localStorage.getItem('role')
    if (token) {
      setIsAuthenticated(true)
      setUsername(savedUsername || '')
      setUserRole(savedRole || '')
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('role')
    setIsAuthenticated(false)
    setUsername('')
    setUserRole('')
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route 
            path="/" 
            element={
              isAuthenticated ? (
                userRole === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/student" />
              ) : (
                <Auth setIsAuthenticated={setIsAuthenticated} setUsername={setUsername} setUserRole={setUserRole} />
              )
            } 
          />
          <Route 
            path="/admin" 
            element={
              isAuthenticated && userRole === 'admin' ? (
                <AdminDashboard username={username} onLogout={handleLogout} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          <Route 
            path="/student" 
            element={
              isAuthenticated && userRole === 'user' ? (
                <StudentDashboard username={username} onLogout={handleLogout} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
