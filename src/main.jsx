import React from 'react'  // React import kiya
import ReactDOM from 'react-dom/client'  // ReactDOM import kiya
import App from './App'  // Main App component import kiya
import './index.css'  // Global CSS import kiya

// Root element mein React app render ki
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>  {/* Strict mode enable kiya for additional checks */}
    <App />  {/* App component render kiya */}
  </React.StrictMode>,
)