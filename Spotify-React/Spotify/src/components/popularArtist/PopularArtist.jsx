import React from 'react'
import './popularArtist.css'
import { ArtistCard } from '../popularArtistCard/ArtistCard'

export const PopularArtist = ({setCurrentPage}) => {
  return (
    <div className='popularArtistMainContainer trendingSectionMainContainer'>
      <span>
        Popular artists
      </span>
      <ArtistCard setCurrentPage={setCurrentPage}/>
    </div>
  )
}
