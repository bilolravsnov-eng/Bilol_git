
import img from '../assets/shopping-bag.svg'

const Navbar = ({ onHome, onMenu, onEvents, onAbout, onLogo }) => {
    return (
        <div className='w-[85%] mx-auto fade-up'>
            <header>
                <nav className='glass flex items-center justify-between px-6 py-[16px] mt-5'>
                    <h1 onClick={onLogo} className='text-2xl font-bold text-gradient cursor-pointer'>pizzashop</h1>

                    <div className='flex items-center gap-[45px]'>
                        <h2 onClick={onHome} className='nav-link'>Home</h2>
                        <h2 onClick={onMenu} className='nav-link'>Menu</h2>
                        <h2 onClick={onEvents} className='nav-link'>Events</h2>
                        <h2 onClick={onAbout} className='nav-link'>About us</h2>
                    </div>

                    <div className='flex items-center gap-5'>
                        <button className='bg-gradient-to-r from-yellow-400 to-red-500 text-white px-8 py-3 rounded-full border-2 border-orange-400 font-bold shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:shadow-orange-500/50 hover:from-yellow-500 hover:to-red-600 active:scale-95 cursor-pointer'>
                            <span className='border-2 border-purple-500 px-2 rounded transition-colors duration-300 group-hover:border-white'>
                                Log in
                            </span>
                        </button>
                        <img className='w-7 h-7 transition-transform duration-300 hover:scale-125 cursor-pointer' src={img} alt="Shopping bag" />
                    </div>

                </nav>
            </header>
        </div>
    )
}

export default Navbar
