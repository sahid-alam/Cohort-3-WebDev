import React from 'react'

const SpecifcMusic = ({currentElement}) => {
  return (
    <div>
        <img src={currentElement.imgSrc} alt="" />
        <h4>{currentElement.heading}</h4>
        <p>{currentElement.subheading}</p>
        <audio src={currentElement.musicFile} autoPlay controls></audio>
    </div>
  )
}

export default SpecifcMusic