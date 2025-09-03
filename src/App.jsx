import { useState } from 'react'  // useState hook import kiya
import LoginForm from './components/LoginForm'  // LoginForm component import kiya
import './App.css'  // App CSS import kiya

function App() {
  const [user, setUser] = useState(null)  // User state initialize kiya

  // Agar user login ho chuka hai toh welcome message show karo
  if (user) {
    return (
      <div className="welcome-container">
        <h1>Welcome, {user.username}!</h1>  {/* Welcome message */}
        <button onClick={() => setUser(null)}>Logout</button>  {/* Logout button */}
      </div>
    )
  }

  // Nahi toh login form show karo
  return (
    <div className="app">
      <LoginForm setUser={setUser} />  {/* LoginForm component with prop */}
    </div>
  )
}

export default App  // App component export kiya