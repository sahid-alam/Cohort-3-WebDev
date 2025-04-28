import React from 'react'
import './navbar.css'
import spotify from '../../assets/spotify.png'

// 1. used the symantic nav tag to build the navbar
const Navbar = () => {
  return (
    <nav>
      <div className="navbar-left">
        <img src={spotify} className="logo" alt="Spotify" />
        <div className="icon-circle">
          <i className="fas fa-home"></i>
        </div>
        <div className="search-bar">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="What do you want to play?" />
          <div className="divider"></div>
          <i className="fas fa-box-archive"></i>
        </div>
      </div>

      <div className='navbarRight'>
        <a href="#" className='links'>Premium</a>
        <a href="#" className='links'>Support</a>
        <a href="#" className='links'>Download</a>
        <div className="divider"></div>
        <a href="#" className='links'><i className="fas fa-download"></i> Install App</a>
        <a href="#" className='links'>Sign up</a>
        <button className="login-btn">Log in</button> 
      </div>
    </nav>
  )
}

export default Navbar