import { useState } from 'react'
import Navbar from './components/Navbar'
import Pizaza from './components/Pizaza'
import Footir from './components/Footir'
import PizzaPage from './components/PizzaPage'
import CardPage from './components/CardPage'
import EventsPage from './components/EventsPage'
import AboutPage from './components/AboutPage'

const App = () => {
  const [page, setPage] = useState('home')

  return (
    <div className='animated-bg text-white min-h-screen relative'>
      <div className='blob w-72 h-72 bg-orange-500 -top-20 -left-20'></div>
      <div className='blob w-96 h-96 bg-red-600 top-1/3 -right-32' style={{ animationDelay: '-6s' }}></div>
      <div className='blob w-80 h-80 bg-yellow-400 bottom-0 left-1/3' style={{ animationDelay: '-12s' }}></div>

      <div className='relative z-10'>
        <Navbar onHome={() => setPage('home')} onMenu={() => setPage('menu')} onEvents={() => setPage('events')} onAbout={() => setPage('about')} onLogo={() => setPage('home')} />
        {page === 'menu' ? (
          <PizzaPage onBack={() => setPage('home')} />
        ) : page === 'card' ? (
          <CardPage onBack={() => setPage('home')} />
        ) : page === 'events' ? (
          <EventsPage onBack={() => setPage('home')} />
        ) : page === 'about' ? (
          <AboutPage onBack={() => setPage('home')} />
        ) : (
          <>
            <Pizaza onOpenMenu={() => setPage('menu')} onOpenCard={() => setPage('card')} />
            <Footir />
          </>
        )}
      </div>
    </div>
  )
}

export default App
