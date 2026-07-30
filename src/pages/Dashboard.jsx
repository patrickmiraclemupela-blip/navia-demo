import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState([
    { label: 'Total Users', value: 12543, icon: '👥' },
    { label: 'Active Sessions', value: 3421, icon: '⚡' },
    { label: 'Conversion Rate', value: '34.8%', icon: '📈' },
    { label: 'Engagement', value: '87.2%', icon: '💡' }
  ])

  const [animatedStats, setAnimatedStats] = useState([0, 0, 0, 0])

  useEffect(() => {
    stats.forEach((stat, index) => {
      if (typeof stat.value === 'number') {
        let current = 0
        const target = stat.value
        const increment = target / 30
        const interval = setInterval(() => {
          current += increment
          if (current >= target) {
            setAnimatedStats(prev => {
              const newStats = [...prev]
              newStats[index] = target
              return newStats
            })
            clearInterval(interval)
          } else {
            setAnimatedStats(prev => {
              const newStats = [...prev]
              newStats[index] = Math.floor(current)
              return newStats
            })
          }
        }, 30)
      }
    })
  }, [])

  const charts = [
    { title: 'Monthly Growth', data: [45, 52, 38, 60, 48, 72, 85], color: '#667eea' },
    { title: 'User Distribution', data: [30, 25, 20, 25], color: '#764ba2' }
  ]

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>📊 Analytics Dashboard</h1>
          <button className="back-btn" onClick={() => navigate('/')}>← Back Home</button>
        </div>
        <button className="qr-btn" onClick={() => navigate('/qr-generator')}>🔗 QR Generator</button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">
                {typeof stat.value === 'number' ? animatedStats[index] : stat.value}
                {typeof stat.value === 'number' && index < 2 ? '' : ''}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>Growth Trend</h3>
          <div className="simple-chart">
            {charts[0].data.map((value, i) => (
              <div key={i} className="chart-bar" style={{ height: `${(value / 100) * 200}px` }}>
                <span>{value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="metrics-container">
          <h3>Key Metrics</h3>
          <div className="metric-list">
            <div className="metric-item">
              <span className="metric-name">Average Session Duration</span>
              <span className="metric-value">4m 32s</span>
            </div>
            <div className="metric-item">
              <span className="metric-name">Bounce Rate</span>
              <span className="metric-value">12.4%</span>
            </div>
            <div className="metric-item">
              <span className="metric-name">Pages per Session</span>
              <span className="metric-value">8.2</span>
            </div>
            <div className="metric-item">
              <span className="metric-name">Revenue Generated</span>
              <span className="metric-value">$24,500</span>
            </div>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-time">2 min ago</span>
            <span className="activity-text">New user registered from New York</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">15 min ago</span>
            <span className="activity-text">10 QR codes generated</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">42 min ago</span>
            <span className="activity-text">Campaign performance increased by 23%</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">1h ago</span>
            <span className="activity-text">System update completed successfully</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard