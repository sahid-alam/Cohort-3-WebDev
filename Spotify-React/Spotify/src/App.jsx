import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar/Navbar'
import { Sidebar } from './components/sidebar/Sidebar'
import { MainSection } from './components/mainSection/MainSection'
import BottomBanner from './components/BottomBanner/BottomBanner'
import '../node_modules/font-awesome/css/font-awesome.min.css'; 
import '@fortawesome/fontawesome-free/css/all.min.css';



function App() {

  return (
    <div className="mainContainer">
      <Navbar />
      <div className="mainSectionContainer">
        <Sidebar />
        <MainSection />
      </div>
      <BottomBanner />
    </div>
  )
}

export default App
