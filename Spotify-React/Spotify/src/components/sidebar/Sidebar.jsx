import React from 'react'
import './sidebar.css'
import { Cards } from './Cards'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faGlobe} from '@fortawesome/free-solid-svg-icons'
import {Globe} from 'lucide-react'

export const Sidebar = () => {
  const text = ["Legal", "Safety & Privacy Centre", "PrivacyPolicy", "Cookies", "AboutAds", "Accessibility"]

  return (
    <div className='sidebarMainContainer'>
      <div className="sidebarTopSection">
        <h3>Your Library</h3>
        <p>+</p>
      </div>
      <div className="sidebarMiddleSection">
        <Cards 
          heading="Create your first playlist" 
          subHeading="It's easy, we will help you" 
          buttonText="Create playlist"
        />
        <Cards 
          heading="Let's find some prodcasts to follow" 
          subHeading="We'll keep you updated on new episodes" 
          buttonText="Browse podcasts"
        />
      </div>
      <div className="sidebarBottomSection">
        <div className="sideBarBtottomSectionTopContainer">
          {
            text.map((el, index) => (
              <p key={index}>{el}</p>
            ))
          }

        </div>
        <div className="sideBarBottomSectionBottomContainer">
          <p>Cookies</p>
        </div>
        <div className="sideBarBottomSectionBottomContainer">
          <button><Globe size={18} /> English</button>
        </div>
      </div>
    </div>
  )
}
