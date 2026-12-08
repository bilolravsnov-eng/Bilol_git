import { useState } from 'react'
import img2 from '../assets/img2.png'
import img1 from '../assets/img1.png'

const events = [
    { icon: '🍕', badge: '-33%', title: '3 Pizza + 1 Kofe', desc: 'Úsh pizza buyırsańız, bir kofe biypul!', img: img2, rot: '-5deg' },
    { icon: '🍕', badge: '2 = 1', title: '2 Pizza — 1 Baha', desc: 'Eki pizza alıń, tek biriniń bahasın tóleń.', img: img1, rot: '4deg' },
    { icon: '👨‍🍳', badge: 'BİYPUL', title: 'Ashxana Turı', desc: 'Pizzanıń qalay pisiriletuginin óz kózińizben kóriń.', img: img2, rot: '-3deg' },
    { icon: '🎓', badge: '-20%', title: 'Studentlerge', desc: 'Student biletin kórsetseńiz 20% arzanlatıw.', img: img2, rot: '5deg' },
    { icon: '🎂', badge: 'SAWǴA', title: 'Tuwılǵan Kún', desc: 'Tuwılǵan kúnіńizde pizza sawǵa etiledi.', img: img1, rot: '-6deg' },
    { icon: '📅', badge: 'DÚYSENBI', title: '2+1 Dúysenbi', desc: 'Hár dúysenbi eki pizzaǵa úshinshisi biypul.', img: img2, rot: '3deg' },
]

const EventsPage = ({ onBack }) => {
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
                <h1 className='text-3xl sm:text-5xl md:text-7xl font-extrabold text-gradient leading-tight'>Events</h1>
                <p className='mt-4 text-gray-200 max-w-xl mx-auto'>
                    Pizza menen baylanıslı eń jaqsı aksiyalar hám shegirmeler. Paydalanıp qalıń!
                </p>
            </div>

            <div className='mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8'>
                {events.map((e, i) => (
                    <div
                        key={e.title}
                        className='glass p-6 flex flex-col items-center text-center relative transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/30 fade-up'
                        style={{ animationDelay: `${0.08 * i}s` }}
                    >
                        <span className='absolute top-4 right-4 bg-gradient-to-r from-red-500 to-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full'>
                            {e.badge}
                        </span>
                        <div style={{ transform: `rotate(${e.rot})` }}>
                            <div className='float-anim'>
                                <img
                                    src={e.img}
                                    alt={e.title}
                                    className='glow-img w-32 sm:w-40 h-32 sm:h-40 object-contain'
                                />
                            </div>
                        </div>
                        <div className='text-4xl'>{e.icon}</div>
                        <h3 className='mt-3 text-xl sm:text-2xl font-bold text-orange-300'>{e.title}</h3>
                        <p className='text-gray-300 text-sm mt-2'>{e.desc}</p>
                        <button
                            onClick={() => setOrdered(e.title)}
                            className='glow-btn mt-4 w-full bg-gradient-to-r from-red-500 to-orange-400 text-white font-bold py-3 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer'
                        >
                            Zakaz ber
                        </button>
                        {ordered === e.title && (
                            <p className='mt-3 text-green-400 font-bold fade-up'>✅ Zakaz berildi!</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default EventsPage
