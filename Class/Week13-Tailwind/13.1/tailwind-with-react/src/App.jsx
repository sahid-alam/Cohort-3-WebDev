import { useState } from 'react'
import './App.css'

// -D means dev deendencies, not meant to be for production  ex. vite
// in monorepose
// tailwind is mobile first, it works in reverse, unprifixwd ulitites takes effect on all screen sizes, but prifixed utilities only take effects on specific break points and ABOVE

function App() {

  return (
    <>
      <div className='flex justify-between'>
        <div className='bg-blue-500 text-white'>hi there 1st div</div>
        <div className='bg-red-400 text-white'>hi there 2nd div</div>
        <div className='bg-green-600 text-white'>hi there 3rd div</div>
      </div>
      <div className='grid grid-cols-12 gap-3'>
        <div className='bg-violet-500 text-white col-span-6'>hi there 1st div</div> 
        {/* if you dont add the class then it will just span through one colomn*/}
        <div className='bg-red-400 text-white col-span-4'>hi there 2nd div</div>
        <div className='bg-yellow-600 text-white col-span-2'>hi there 3rd div</div>
      </div>

      <div className=' md:bg-amber-400 sm:bg-blue-400 bg-purple-400 rounded-full'>Hii</div> 

      {/* smallest will be purple then from small to mid blue and them mid to ... amber */}
      <br /> <hr /> <br />
      <div className=' grid grid-cols-12'>
        {/* this is the way to add custom color */}
        <div className='bg-[#ff0000] text-white col-span-12 sm:col-span-5 text-2xl'>hi there 1st div</div> 
        <div className='bg-red-400 text-white col-span-12 sm:col-span-2'>hi there 2nd div</div>
        <div className='bg-yellow-600 text-white col-span-12 sm:col-span-5'>hi there 3rd div</div>
      </div>
    </>
  )
}

export default App
