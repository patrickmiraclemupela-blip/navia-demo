import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/JokeGenerator.css'

function JokeGenerator() {
  const navigate = useNavigate()
  const [joke, setJoke] = useState(null)
  const [category, setCategory] = useState('Any')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)

  const categories = ['Any', 'Programming', 'Misc', 'Dark', 'Pun', 'Knock-knock', 'General']

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoriteJokes')
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  const fetchJoke = async (selectedCategory = category) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`https://v2.jokeapi.dev/joke/${selectedCategory}?type=single`)
      if (!response.ok) throw new Error('Failed to fetch joke')
      
      const data = await response.json()
      if (data.error) {
        setError('Could not fetch a joke. Try another category!')
      } else {
        setJoke({
          text: data.joke,
          category: selectedCategory,
          id: Date.now()
        })
        setError(null)
      }
    } catch (err) {
      setError('Error fetching joke: ' + err.message)
      setJoke(null)
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory)
    fetchJoke(newCategory)
  }

  const addToFavorites = () => {
    if (joke && !favorites.some(fav => fav.id === joke.id)) {
      const updatedFavorites = [...favorites, joke]
      setFavorites(updatedFavorites)
      localStorage.setItem('favoriteJokes', JSON.stringify(updatedFavorites))
    }
  }

  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(fav => fav.id !== id)
    setFavorites(updatedFavorites)
    localStorage.setItem('favoriteJokes', JSON.stringify(updatedFavorites))
  }

  const copyToClipboard = () => {
    if (joke) {
      navigator.clipboard.writeText(joke.text)
      alert('Joke copied to clipboard!')
    }
  }

  // Fetch initial joke on mount
  useEffect(() => {
    fetchJoke()
  }, [])

  return (
    <div className="joke-generator-container">
      <div className="joke-header">
        <div className="joke-title-section">
          <h1>😂 Random Joke Generator</h1>
          <p>Laugh out loud with our amazing joke API</p>
        </div>
        <button className="back-btn" onClick={() => navigate('/')}>← Back Home</button>
      </div>

      <div className="joke-content">
        <div className="joke-main-section">
          <div className="category-selector">
            <h3>Choose Category</h3>
            <div className="category-buttons">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="joke-display">
            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
                <p>Loading a funny joke...</p>
              </div>
            ) : error ? (
              <div className="error-box">
                <p>⚠️ {error}</p>
                <button onClick={() => fetchJoke()} className="retry-btn">
                  Try Again
                </button>
              </div>
            ) : joke ? (
              <div className="joke-card">
                <div className="joke-category-badge">{joke.category}</div>
                <p className="joke-text">{joke.text}</p>
                <div className="joke-actions">
                  <button onClick={() => fetchJoke()} className="next-btn">
                    ➡️ Next Joke
                  </button>
                  <button onClick={copyToClipboard} className="copy-btn">
                    📋 Copy
                  </button>
                  <button 
                    onClick={addToFavorites}
                    className={`favorite-btn ${favorites.some(fav => fav.id === joke.id) ? 'favorited' : ''}`}
                    disabled={favorites.some(fav => fav.id === joke.id)}
                  >
                    ❤️ Save
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="joke-sidebar">
          <div className="favorites-toggle">
            <button 
              className={`toggle-btn ${showFavorites ? 'active' : ''}`}
              onClick={() => setShowFavorites(!showFavorites)}
            >
              ⭐ Favorites ({favorites.length})
            </button>
          </div>

          {showFavorites ? (
            <div className="favorites-list">
              {favorites.length > 0 ? (
                favorites.map((fav) => (
                  <div key={fav.id} className="favorite-item">
                    <p className="fav-text">{fav.text.substring(0, 80)}...</p>
                    <div className="fav-actions">
                      <button 
                        onClick={() => removeFavorite(fav.id)}
                        className="delete-btn"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-favorites">No favorites yet! Save your favorite jokes.</p>
              )}
            </div>
          ) : (
            <div className="joke-stats">
              <h3>📊 Stats</h3>
              <div className="stat-item">
                <span>Total Jokes Generated</span>
                <span className="stat-value">∞</span>
              </div>
              <div className="stat-item">
                <span>Favorites Saved</span>
                <span className="stat-value">{favorites.length}</span>
              </div>
              <div className="stat-item">
                <span>Current Category</span>
                <span className="stat-value">{category}</span>
              </div>
              <div className="info-box">
                <h4>💡 Tips</h4>
                <ul>
                  <li>Try all categories</li>
                  <li>Save favorites</li>
                  <li>Copy & share jokes</li>
                  <li>Powered by JokeAPI</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default JokeGenerator