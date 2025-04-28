import React, { useState } from 'react'
import './MainSection.css'
import { Trending } from '../trending/Trending'
import { PopularArtist } from '../popularArtist/PopularArtist'
import SpecifcMusic from '../../pages/specifcMusic/SpecifcMusic'

export const MainSection = () => {
  const [ currentPage, setCurrentPage ] = useState("home")
  const [ currentElement, setCurrentElement ] = useState(null)
  return (
    <main className='mainSection'>
      {
        currentPage === "home" ? 
          <>
            <Trending setCurrentPage={setCurrentPage} setCurrentElement={setCurrentElement}/>
            <PopularArtist setCurrentPage={setCurrentPage}/>
          </> : currentPage === "musicSpecificPage" ? <> < SpecifcMusic currentElement={currentElement} /></> :
                currentPage === "artistSpecificPage" ? <>ARTIST</> : null
      }
        
    </main>
  )
}

