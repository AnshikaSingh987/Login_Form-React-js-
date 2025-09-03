import { useState } from 'react'
import './LoginForm.css'

const LoginForm = ({ setUser }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Form submit handle karne ka function
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // API call with error handling
      const response = await fetch('https://localhost:7167/api/Auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ username, password }),
      })

      // Check if response is okay
      if (response.ok) {
        const data = await response.json()
        setUser({ username: data.username })
      } else {
        // Handle different HTTP errors
        if (response.status === 401) {
          setError('Invalid username or password')
        } else if (response.status === 400) {
          setError('Username and password are required')
        } else {
        //  setError(Server error: ${response.status})
        }
      }
    } catch (err) {
      console.error('API call error:', err)
      setError('Cannot connect to server. Please make sure the API is running on https://localhost:7167')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={isLoading}
            placeholder="Enter username"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            placeholder="Enter password"
          />
        </div>
        
        <button type="submit" disabled={isLoading} className={isLoading ? 'loading' : ''}>
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Logging in...
            </>
          ) : (
            'Login'
          )}
        </button>

        {/* Test credentials for easy testing */}
        <div className="test-credentials">
          <h4>Test Credentials:</h4>
          <p>Username: <strong>testuser</strong></p>
          <p>Password: <strong>password123</strong></p>
        </div>

        {/* API connection status */}
        <div className="api-status">
          <h4>API Connection:</h4>
          <p>Ensure API is running at: <code>https://localhost:7167</code></p>
          <button type="button" onClick={() => window.open('https://localhost:7167/swagger', '_blank')}>
            Open API Swagger
          </button>
        </div>
      </form>
    </div>
  )
}

export default LoginForm