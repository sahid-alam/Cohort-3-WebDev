import React from 'react'
import './trendingCard.css'
import { TrendingCardData } from '../../Config/config'


export const TrendingCard = ({setCurrentPage, setCurrentElement}) => {

  return (
    <>
      <div className='trendingCardMainContainer'>
        {
          TrendingCardData.map((el,index) => {
            return (
                <div key={index} className='cardContainer' 
                    onClick={()=>{setCurrentPage("musicSpecificPage")
                    setCurrentElement(el)
                }}>
                  <img src={el.imgSrc} alt="" /> 
                  {/* use { } instead of " " when using el,imgsrc */}
                  <div className="cardTextContainer">
                    <h3>{el.heading}</h3>
                    <p>{el.subheading}</p>
                  </div>
                  <span className='playbutton'>
                    <svg data-encore-id="icon" role="img" aria-hidden="true" className="e-9890-icon e-9890-baseline" viewBox="0 0 24 24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path></svg>
                  </span>
                </div>
            )
          })
        }
      </div>
    </>
  )
}
