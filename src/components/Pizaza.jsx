import React from 'react'
import img2 from '../assets/img2.png'
import img1 from '../assets/img1.png'

const Pizaza = () => {
    return (
        <>


            <div className=' mx-auto max-[100%] w-[85%]'>
                <div className=' text-5xl py-[10px]'>
                    <h1>The Fastest <br /> Pizza      Delivery</h1>
                </div>

                <div>
                    <div>
                        <h6>We will deliver juicy pizza for your family in <br /> 30 minutes, if the courier is late - pizza is free!</h6>
                    </div>


                    <div className='py-[10px]'>
                        <img src={img1} alt="" />
                    </div>
                </div>


                <div className="flex items-center w-[390px] h-[95px] border-2 border-orange-400 rounded-full overflow-hidden">

                    <button className="w-1/2 h-full bg-gradient-to-r from-red-500 to-orange-400 text-white text-3xl font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/40">
                        To order
                    </button>

                    <button className="w-1/2 h-full text-orange-400 text-2xl font-bold transition-all duration-300 hover:bg-orange-500 hover:text-white hover:scale-105">
                        Pizza-Menu
                    </button>
                </div>

            </div>




        </>
    )
}

export default Pizaza