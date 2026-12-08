import { useState } from 'react'

import img from '../assets/shopping-bag.svg'

const Navbar = ({ onHome, onMenu, onEvents, onAbout, onLogo }) => {
    const [open, setOpen] = useState(false)

    const links = [
        { label: 'Home', action: onHome },
        { label: 'Menu', action: onMenu },
        { label: 'Events', action: onEvents },
        { label: 'About us', action: onAbout },
    ]

    const go = (action) => {
        action()
        setOpen(false)
    }

    return (
        <div className='w-[90%] md:w-[85%] mx-auto fade-up'>
            <header>
                <nav className='glass flex items-center justify-between px-4 md:px-6 py-[14px] md:py-[16px] mt-4 md:mt-5 relative'>
                    <h1 onClick={onLogo} className='text-lg sm:text-xl md:text-2xl font-bold text-gradient cursor-pointer'>pizzashop</h1>

                    <div className='hidden md:flex items-center gap-[45px]'>
                        {links.map((l) => (
                            <h2 key={l.label} onClick={l.action} className='nav-link'>{l.label}</h2>
                        ))}
                    </div>

                    <div className='flex items-center gap-3 md:gap-5'>
                        <button className='hidden sm:inline-block bg-gradient-to-r from-yellow-400 to-red-500 text-white px-4 md:px-8 py-2 md:py-3 rounded-full border-2 border-orange-400 font-bold shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:shadow-orange-500/50 hover:from-yellow-500 hover:to-red-600 active:scale-95 cursor-pointer'>
                            <span className='border-2 border-purple-500 px-2 rounded transition-colors duration-300 group-hover:border-white'>
                                Log in
                            </span>
                        </button>
                        <img className='w-7 h-7 transition-transform duration-300 hover:scale-125 cursor-pointer' src={img} alt="Shopping bag" />

                        <button
                            onClick={() => setOpen(!open)}
                            aria-label='Menu'
                            className='md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9 cursor-pointer'
                        >
                            <span className={`block w-6 h-0.5 bg-orange-400 rounded transition-all duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`}></span>
                            <span className={`block w-6 h-0.5 bg-orange-400 rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`}></span>
                            <span className={`block w-6 h-0.5 bg-orange-400 rounded transition-all duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`}></span>
                        </button>
                    </div>

                    <div className={`md:hidden absolute top-full left-0 right-0 mt-3 glass p-5 flex flex-col gap-4 origin-top transition-all duration-300 ${open ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'}`}>
                        {links.map((l) => (
                            <h2 key={l.label} onClick={() => go(l.action)} className='nav-link text-lg'>{l.label}</h2>
                        ))}
                        <button className='sm:hidden bg-gradient-to-r from-yellow-400 to-red-500 text-white px-6 py-2 rounded-full border-2 border-orange-400 font-bold'>
                            Log in
                        </button>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Navbar
