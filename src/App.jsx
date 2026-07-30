import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import QRGenerator from './pages/QRGenerator'
import JokeGenerator from './pages/JokeGenerator'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/qr-generator" element={<QRGenerator />} />
        <Route path="/joke-generator" element={<JokeGenerator />} />
      </Routes>
    </Router>
  )
}

export default App