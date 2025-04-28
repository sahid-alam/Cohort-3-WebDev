import React from 'react'
import './ArtistCard.css'
import { ArtistCardData } from '../../Config/config'

export const ArtistCard = ({setCurrentPage}) => {
  return (
    <div className='artistCardMainContainer'>
      {
        ArtistCardData.map( (el, index) => {
          return (  
              <div key={index} className="ArtistCard" onClick={()=> { setCurrentPage("artistSpecificPage")}}>
                <img src={el.img} alt="" />
                <div className="textContainer">
                  <h4>{el.name}</h4>
                  <p>{el.subheading}</p>
                </div>
                <span id='playbtn'>
                  <svg data-encore-id="icon" role="img" aria-hidden="true" className="e-9890-icon e-9890-baseline" viewBox="0 0 24 24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path></svg>
                </span>
              </div>
            )
        })
      }
    </div>
  )
}
