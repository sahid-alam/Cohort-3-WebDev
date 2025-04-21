import React, { useContext } from 'react'
import { AuthContext } from './AuthSystem'

// destructuring props directly in functional parameters
const AppBar = ({username: propUsername, isLoggedIn: propIsLoggedIn, logout: propLogout}) => {

  const contextValue = useContext(AuthContext);

  const displayUsername = contextValue?.username ?? propIsLoggedIn // learned new operator
  const displayIsLoggedIn = contextValue?.isLoggedIn ?? propIsLoggedIn
  const handleLogout = contextValue?.logout ?? propLogout

  return (
    <div className='app-bar'>
      <h1>Auth System Demo</h1>
      { displayIsLoggedIn ? (
        <div className='user-section'>
          <span>Welcome, {displayUsername}!</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <span>Not Logged in</span>
      )}
    </div>
  )
}

export default AppBar