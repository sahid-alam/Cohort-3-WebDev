import { Routes, Route } from 'react-router-dom'
import { AmazonStyleCart } from './Components/AmazonStyleCart'
import { WishList } from './Components/WishList'
import './App.css'

function App() {


  return (
    <>
      <Routes>
        <Route path='/cart' element={<AmazonStyleCart />} />
        <Route path='/wishlist' element={<WishList />} />
        <Route path='*' element={<WishList />} />
      </Routes>
    </>
  )
}

export default App
