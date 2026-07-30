import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import QRCode from 'qrcode'
import '../styles/QRGenerator.css'

function QRGenerator() {
  const navigate = useNavigate()
  const [qrValue, setQrValue] = useState('https://github.com/patrickmiraclemupela-blip')
  const [qrImage, setQrImage] = useState(null)
  const [history, setHistory] = useState([])
  const canvasRef = useRef(null)

  const generateQR = async (value) => {
    try {
      const url = await QRCode.toDataURL(value, {
        width: 300,
        margin: 10,
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      })
      setQrImage(url)
      
      // Add to history
      setHistory(prev => [
        { id: Date.now(), value, timestamp: new Date().toLocaleTimeString() },
        ...prev
      ].slice(0, 5))
    } catch (err) {
      alert('Error generating QR code: ' + err.message)
    }
  }

  const handleGenerate = () => {
    if (qrValue.trim()) {
      generateQR(qrValue)
    } else {
      alert('Please enter a value to generate QR code')
    }
  }

  const handleDownload = () => {
    if (qrImage) {
      const link = document.createElement('a')
      link.href = qrImage
      link.download = `qrcode-${Date.now()}.png`
      link.click()
    }
  }

  const handleHistoryClick = (value) => {
    setQrValue(value)
    generateQR(value)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGenerate()
    }
  }

  return (
    <div className="qr-generator-container">
      <div className="qr-header">
        <div className="qr-title-section">
          <h1>📱 QR Code Generator</h1>
          <p>Create professional QR codes instantly</p>
        </div>
        <button className="back-btn" onClick={() => navigate('/')}>← Back Home</button>
      </div>

      <div className="qr-content">
        <div className="qr-input-section">
          <h2>Generate QR Code</h2>
          <div className="input-group">
            <input
              type="text"
              value={qrValue}
              onChange={(e) => setQrValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter URL, text, or any data..."
              className="qr-input"
            />
            <button onClick={handleGenerate} className="generate-btn">
              Generate
            </button>
          </div>

          {qrImage && (
            <div className="qr-display">
              <img src={qrImage} alt="Generated QR Code" className="qr-image" />
              <button onClick={handleDownload} className="download-btn">
                ⬇️ Download QR Code
              </button>
            </div>
          )}
        </div>

        <div className="qr-sidebar">
          <h3>Recent QR Codes</h3>
          <div className="history-list">
            {history.length > 0 ? (
              history.map((item) => (
                <div
                  key={item.id}
                  className="history-item"
                  onClick={() => handleHistoryClick(item.value)}
                >
                  <div className="history-value">{item.value.substring(0, 30)}...</div>
                  <div className="history-time">{item.timestamp}</div>
                </div>
              ))
            ) : (
              <p className="no-history">No QR codes generated yet</p>
            )}
          </div>

          <div className="qr-tips">
            <h3>💡 Tips</h3>
            <ul>
              <li>Enter any URL or text</li>
              <li>QR codes are saved to history</li>
              <li>Download and share instantly</li>
              <li>Works on mobile & desktop</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QRGenerator