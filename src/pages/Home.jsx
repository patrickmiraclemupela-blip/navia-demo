import React from 'react'
import { useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import '../styles/Home.css'

function Home() {
  const navigate = useNavigate()

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
  }

  const handleExplore = () => {
    triggerConfetti()
    setTimeout(() => {
      navigate('/dashboard')
    }, 500)
  }

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="header">
          <h1 className="title">🚀 NAVIA</h1>
          <p className="subtitle">Next-Generation Navigation & Analytics</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics Dashboard</h3>
            <p>Real-time insights and performance metrics</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>QR Code Generator</h3>
            <p>Create and manage QR codes instantly</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">😂</div>
            <h3>Joke Generator</h3>
            <p>Random jokes from external API</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>High Performance</h3>
            <p>Lightning-fast processing and delivery</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Enterprise Grade</h3>
            <p>Secure and scalable solutions</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Modern Design</h3>
            <p>Beautiful glassmorphism UI</p>
          </div>
        </div>

        <button className="cta-button" onClick={handleExplore}>
          Explore Dashboard
        </button>

        <div className="quick-nav">
          <p>or jump directly to:</p>
          <div className="quick-nav-buttons">
            <button onClick={() => navigate('/dashboard')} className="quick-btn">🎯 Dashboard</button>
            <button onClick={() => navigate('/qr-generator')} className="quick-btn">📱 QR Gen</button>
            <button onClick={() => navigate('/joke-generator')} className="quick-btn">😂 Jokes</button>
          </div>
        </div>

        <div className="footer-text">
          <p>✨ Transform your business with intelligent navigation solutions</p>
        </div>
      </div>
    </div>
  )
}

export default Home