import React from 'react'
import './sidebar.css'

export const Cards = ({heading, subHeading, buttonText}) => {
  return (
    <div className='sidebarMiddleCard'>
        <h4>{heading}</h4>
        <p>{subHeading}</p>
        <button>{buttonText}</button>
    </div>
  )
}
