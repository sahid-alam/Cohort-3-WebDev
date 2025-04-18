import React from 'react'

const Header = ({message}) => {
  return (
    <div style={{backgroundColor: "#c59771bd", padding: "16px 32px", borderBottom: '2px solid #ccc'}}
    >
      <h1 style={{color: "white"}}>{message}</h1>
    </div>
  )
}

export default Header