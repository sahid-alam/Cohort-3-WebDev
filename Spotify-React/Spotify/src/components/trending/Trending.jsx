import React from 'react'
import './trending.css'
import { TrendingCard } from '../trendingCard/TrendingCard'

export const Trending = ({setCurrentPage, setCurrentElement}) => {
  return (
    <div className='trendingSectionMainContainer'>
        <span>
          Trending songs
        </span>
        <TrendingCard setCurrentPage={setCurrentPage} setCurrentElement={setCurrentElement}/>
    </div>
  )
}
