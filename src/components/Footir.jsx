import React from 'react'

const Footir = () => {
    return (
        <div className='mx-auto max-[100%] w-[85%]'>
            <footer className=" text-white py-16">
                <div className="w-[85%] mx-auto">

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                        <h1 className="text-3xl font-bold text-orange-500 hover:text-orange-300 transition duration-300 cursor-pointer">
                            pizzashop
                        </h1>

                        <div>
                            <h2 className="text-xl mb-5 font-bold">Home</h2>
                            <ul className="space-y-4 text-gray-400">
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">To Order</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">About us</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">Events</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">Menu</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl mb-5 font-bold">Events</h2>
                            <ul className="space-y-4 text-gray-400">
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">3 Pizza 1 Free Coffee</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">2 Pizza for 1 Price</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">Kitchen Tour</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-xl mb-5 font-bold">Menu</h2>
                            <ul className="space-y-4 text-gray-400">
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">Show All</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">Seaproducts</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">Vegan</li>
                                <li className="hover:text-orange-500 hover:translate-x-2 transition duration-300 cursor-pointer">Meat</li>
                            </ul>
                        </div>

                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 mt-24">

                        <a href="tel:+93733355533"
                            className="text-orange-500 text-2xl hover:text-orange-300 hover:scale-105 transition duration-300">
                            +7 (937) 333-55-33
                        </a>

                        <div className="flex gap-6 text-3xl text-orange-500">
                            <a href="#" className="hover:text-white hover:-translate-y-2 hover:scale-125 transition duration-300">◎</a>
                            <a href="#" className="hover:text-white hover:-translate-y-2 hover:scale-125 transition duration-300">𝕏</a>
                            <a href="#" className="hover:text-white hover:-translate-y-2 hover:scale-125 transition duration-300">f</a>
                        </div>

                    </div>

                </div>
            </footer>
        </div>
    )
}

export default Footir