import { useState } from 'react'
import img2 from '../assets/img2.png'
import img1 from '../assets/img1.png'

const pizzas = [
    { name: 'Margherita', desc: 'Pomidor, mozzarella, bazilik', price: '45 000', img: img2, rot: '-5deg' },
    { name: 'Pepperoni', desc: 'Pepperoni, mozzarella, sos', price: '55 000', img: img2, rot: '4deg' },
    { name: 'Tórt pishloq', desc: 'Mozzarella, parmezan, gorgonzola', price: '60 000', img: img1, rot: '-3deg' },
    { name: 'Vegan', desc: 'Baqla janlıǵı, zaytun, qızılsha', price: '50 000', img: img2, rot: '6deg' },
    { name: 'Góshli', desc: 'Mol góshi, piyaz, qalampir', price: '65 000', img: img1, rot: '-6deg' },
    { name: 'Gavayi', desc: 'Tovuq, ananas, pishloq', price: '58 000', img: img2, rot: '3deg' },
]

const PizzaPage = ({ onBack }) => {
    const [ordered, setOrdered] = useState(null)

    return (
        <div className='mx-auto w-[90%] md:w-[85%] py-10 fade-up'>
            <button
                onClick={onBack}
                className='mb-8 glass px-6 py-2 text-orange-300 font-bold transition-all duration-300 hover:scale-105 hover:text-white cursor-pointer'
            >
                ← Bas bet
            </button>

            <div className='text-center'>
                <h1 className='text-3xl sm:text-5xl md:text-7xl font-extrabold text-gradient leading-tight'>
                    Pizza Menu
                </h1>
                <p className='mt-4 text-gray-200 max-w-xl mx-auto'>
                    Eń dámli hám juwshı pizzalar. Tańlań hám 30 minut ishinde jetkerip beremiz!
                </p>
            </div>

            <div className='mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8'>
                {pizzas.map((p, i) => (
                    <div
                        key={p.name}
                        className='glass p-6 flex flex-col items-center text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/30 fade-up'
                        style={{ animationDelay: `${0.08 * i}s` }}
                    >
                        <div style={{ transform: `rotate(${p.rot})` }}>
                            <div className='float-anim'>
                                <img
                                    src={p.img}
                                    alt={p.name}
                                    className='glow-img w-40 sm:w-48 h-40 sm:h-48 object-contain'
                                />
                            </div>
                        </div>
                        <h3 className='mt-4 text-xl sm:text-2xl font-bold text-orange-300'>{p.name}</h3>
                        <p className='text-gray-300 text-sm mt-1'>{p.desc}</p>
                        <div className='mt-4 text-xl font-bold text-white'>{p.price} сум</div>
                        <button
                            onClick={() => setOrdered(p.name)}
                            className='glow-btn mt-4 w-full bg-gradient-to-r from-red-500 to-orange-400 text-white font-bold py-3 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer'
                        >
                            Buyırtpa beriw
                        </button>
                        {ordered === p.name && (
                            <p className='mt-3 text-green-400 font-bold fade-up'>✅ Buyırtpa berildi!</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PizzaPage
