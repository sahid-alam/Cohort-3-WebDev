import React, { createContext, useState, useEffect } from 'react'
import AppBar from './AppBar';
import Home from './Home'
import Login from './Login'

export const AuthContext = createContext(undefined)

const AuthSystem = () => {
  const [ useContextApi, setUseContextApi ] = useState(false)
  const [ userName, setUsername ] = useState("")
  const [ isLoggedIn, setIsLoggedIn ] = useState(false)

  const login = (newUsername) => {
    if (newUsername === '' ) {
      alert("Enter User name") 
      return
    }
    setUsername(newUsername)
    setIsLoggedIn(true)
    console.log(isLoggedIn)
  }

  const logout = () => {
    setUsername('')
    setIsLoggedIn(false)
  }

   // Log whenever the context API toggle changes
   useEffect(() => {
    console.log('Context API Toggle:', useContextApi ? 'ON' : 'OFF');
  }, [useContextApi]);

  const contextValue = useContextApi ? { userName, isLoggedIn, login, logout} : undefined
  console.log('Current Context Value:', contextValue);  // Log current context value

  return (
    <AuthContext.Provider value={contextValue}>
      <div style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
        <AppBar 
          username={!useContextApi ? userName : undefined}
          isLoggedIn={!useContextApi ? isLoggedIn : undefined}
          logout={!useContextApi ? logout : undefined}
        />
        <div style={{display: 'flex',
          backgroundColor: '#f0f0f0',
          justifyContent: 'flex-end',
          padding: '1rem'}}>
          <div style={{display: 'flex', 
            alignItems: 'center',
            gap: '0.5rem'
            }}>
            <input 
              id='use-context-api'
              type="checkbox"
              checked={useContextApi}
              onChange={(e) => setUseContextApi(e.target.checked)} 
            />
            <label htmlFor="use-context-api">
              Use Context Api : {useContextApi ? "On" : "Off"}
            </label>
          </div>
        </div>
        <main style={{ padding: '1rem', flex: 1 }}>
          { isLoggedIn ? ( <Home /> 
          ) : ( 
              // passing the login prop
            <Login onLogin={login} /> 
          )}
        </main>
      </div>
    </AuthContext.Provider>
  )
}

export default AuthSystem