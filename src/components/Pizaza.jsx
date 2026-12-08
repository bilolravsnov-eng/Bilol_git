import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'

const features = [
    { icon: '🚀', title: 'Tez jetkeriw', desc: '30 minut ishinde eshigіńizge jetkeremiz.' },
    { icon: '🍕', title: 'Dámli pizza', desc: 'Taza ónimlerden, pechde pisirilgen.' },
    { icon: '💳', title: 'Qolaylı baha', desc: 'Eń jaqsı baha hám úlken tanlaw.' },
]

const Pizaza = ({ onOpenMenu, onOpenCard }) => {
    return (
        <>


            <div className='mx-auto w-[90%] md:w-[85%]'>
                <div className='text-3xl sm:text-5xl md:text-6xl lg:text-7xl py-[10px] fade-up' style={{ animationDelay: '0.15s' }}>
                    <h1 className='text-gradient font-extrabold leading-tight'>The Fastest <br /> Pizza Delivery</h1>
                </div>

                <div>
                    <div className='fade-up' style={{ animationDelay: '0.3s' }}>
                        <h6 className='text-gray-200 text-sm sm:text-base'>We will deliver juicy pizza for your family in <br className='hidden sm:block' /> 30 minutes, if the courier is late - pizza is free!</h6>
                    </div>


                    <div className='py-[10px] fade-up' style={{ animationDelay: '0.45s' }}>
                        <img className='float-anim glow-img w-full max-w-md mx-auto' src={img1} alt="" />
                    </div>
                </div>


                <div className='fade-up flex items-center w-full max-w-[390px] h-[80px] md:h-[95px] border-2 border-orange-400 rounded-full overflow-hidden glass' style={{ animationDelay: '0.6s' }}>

                    <button onClick={onOpenMenu} className='glow-btn w-1/2 h-full bg-gradient-to-r from-red-500 to-orange-400 text-white text-lg sm:text-2xl md:text-3xl font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer'>
                        To order
                    </button>

                    <button onClick={onOpenMenu} className='w-1/2 h-full text-orange-400 text-sm sm:text-xl md:text-2xl font-bold transition-all duration-300 hover:bg-orange-500 hover:text-white hover:scale-105 cursor-pointer'>
                        Pizza-Menu
                    </button>
                </div>

                <div className='mt-14 md:mt-20 text-center fade-up' style={{ animationDelay: '0.7s' }}>
                    <h2 className='text-2xl sm:text-4xl font-extrabold text-gradient'>Nege bizdi tańlaw kerek?</h2>
                    <p className='mt-3 text-gray-200 max-w-xl mx-auto'>
                        Biz tek pizza satpaymiz — biz hár bir buyırtpaǵa quwanısh qoshamız.
                    </p>
                </div>

                <div className='mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8'>
                    {features.map((f, i) => (
                        <div
                            key={f.title}
                            onClick={f.title === 'Qolaylı baha' ? onOpenCard : undefined}
                            className='glass p-6 sm:p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/30 fade-up cursor-pointer'
                            style={{ animationDelay: `${0.8 + i * 0.1}s` }}
                        >
                            <div className='text-4xl sm:text-5xl'>{f.icon}</div>
                            <h3 className='mt-4 text-xl sm:text-2xl font-bold text-orange-300'>{f.title}</h3>
                            <p className='mt-2 text-gray-300 text-sm'>{f.desc}</p>
                        </div>
                    ))}
                </div>

                <div className='mt-14 md:mt-20 glass p-6 sm:p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center fade-up'>
                    <img className='float-anim glow-img w-full max-w-xs sm:max-w-sm mx-auto' src={img2} alt="Pizza" />
                    <div>
                        <h2 className='text-2xl sm:text-3xl font-extrabold text-gradient'>Pizza haqqında</h2>
                        <p className='mt-4 text-gray-200 leading-relaxed'>
                            Pizza — bul tek awqat emes, bul dostlıq hám quwanıshtıń ramzi. Bizdiń pechde
                            taza ónimlerden, haqıyqıy italiya retsepti boyınsha pisiriledi. Hár bir pizza
                            juwshı, xosh iyisli hám dámli bolıp shıǵadı.
                        </p>
                        <button
                            onClick={onOpenMenu}
                            className='glow-btn mt-6 w-full sm:w-auto bg-gradient-to-r from-red-500 to-orange-400 text-white font-bold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer'
                        >
                            Menyu ashıw
                        </button>
                    </div>
                </div>

            </div>




        </>
    )
}

export default Pizaza
