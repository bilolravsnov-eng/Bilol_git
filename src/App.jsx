import React from 'react'
import Navbar from './components/Navbar'
import Pizaza from './components/Pizaza'
import Footir from './components/Footir'
const App = () => {
  return (
    <div className=' bg-amber-900'>
      <Navbar />
      <Pizaza />
      <Footir />
    </div>
  )
}

export default App