import React, { useContext, useState } from 'react'
import { AuthContext } from './AuthSystem';

const Login = ({ onLogin: propOnLogin}) => {
  const [ userName, setUsername ] = useState('');
  const contextValue = useContext(AuthContext);

  const handleLogin = () => {
    //  check whether onLogin recieved or not as prop
    if ( contextValue?.onLogin ) {
      contextValue.onLogin(userName);
      console.log('Login using Context API');
    } else if (propOnLogin){ // fallback for state lifting
      propOnLogin(userName)
      console.log('Login using State Lifting');
    }
    setUsername('')
  }

  return (
    <div className='login-form'>
      <div className='form-group'>
        <label htmlFor="username">Username</label>
        <input 
          id='username'
          value={userName}
          onChange={(e) => setUsername(e.target.value)}
          placeholder='Enter your username'
          type="text" />
      </div>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login