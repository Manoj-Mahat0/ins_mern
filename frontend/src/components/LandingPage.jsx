import { Link } from 'react-router-dom'
import './LandingPage.css'

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Student Task Manager</h1>
          <p className="hero-subtitle">
            Complete solution for managing students, tasks, and assignments with role-based access control
          </p>
          <div className="hero-buttons">
            <Link to="/auth" className="btn btn-primary">Get Started</Link>
            <Link to="/about" className="btn btn-secondary">Learn Mo