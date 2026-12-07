
import React from 'react'
import img from '../assets/shopping-bag.svg'

const Navbar = () => {
    return (
        <div className='w-[85%] mx-auto'>
            <header>
                <nav className='flex items-center justify-between py-[20px]'>

                    <h1 className='text-2xl font-bold'>pizzashop</h1>

                    <div className='flex items-center gap-[45px]'>
                        <h2>Home</h2>
                        <h2>Menu</h2>
                        <h2>Events</h2>
                        <h2>About us</h2>
                    </div>

                    <div className='flex items-center gap-5'>
                        <button className='bg-gradient-to-r from-yellow-400 to-red-500 text-white px-8 py-3 rounded-full border-2 border-orange-400 font-bold shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:shadow-orange-500/50 hover:from-yellow-500 hover:to-red-600 active:scale-95 cursor-pointer'>
                            <span className='border-2 border-purple-500 px-2 rounded transition-colors duration-300 group-hover:border-white'>
                                Log in
                            </span>
                        </button>
                        <img className='w-7 h-7' src={img} alt="Shopping bag" />
                    </div>

                </nav>
            </header>
        </div>
    )
}

export default Navbar
