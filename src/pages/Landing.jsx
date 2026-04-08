import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Landing.css'

function Landing() {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()

  const handleAnalyze = () => {
    if (username.trim() === '') return
    navigate(`/report/${username}`)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleAnalyze()
  }

  return (
    <div className="landing">

      {/* Navbar */}
      <nav className="nav">
        <span className="nav-logo">DevMirror</span>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">AI-Powered Developer Intelligence</div>
        <h1 className="hero-title">See your developer self, clearly.</h1>
        <p className="hero-subtitle">
          Enter any GitHub username — get an AI-powered skill snapshot, hiring score & learning roadmap.
        </p>
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={handleKeyPress}
            className="search-input"
          />
          <button onClick={handleAnalyze} className="search-btn">
            Analyze
          </button>
        </div>
        <p className="hero-examples">
          Try: torvalds · gaearon · vinotha-M-1096
        </p>
      </div>

      {/* How it works */}
      <div className="how-section" id="how">
        <h2 className="how-title">How it works</h2>
        <p className="how-subtitle">Three simple steps to understand any developer profile</p>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Enter username</h3>
            <p>Any public GitHub profile</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>AI analyzes</h3>
            <p>GitHub API + Claude AI</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Get your report</h3>
            <p>Skills, score & roadmap</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Landing