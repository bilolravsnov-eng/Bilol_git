import img2 from '../assets/img2.png'

const info = [
    { icon: '📍', title: 'Jaylasqan ornı', text: 'Nókis qalası, Berdaq kóshesi, 24-úy' },
    { icon: '🕒', title: 'Islew waqtı', text: 'Hár kúni 10:00 — 23:00' },
    { icon: '📞', title: 'Telefon', text: '+7 (937) 333-55-33', href: 'tel:+79373335533' },
    { icon: '🚀', title: 'Jetkeriw', text: '30 minut ishinde eshigizge' },
]

const steps = [
    'Nókis qalası orayına jetiń.',
    'Berdaq kóshesi boyınsha shıǵısqa qarap júriń.',
    '24-úydiń qasında "pizzashop" belgisin kóresiz.',
    'Eshikten kiriń — biz sizdi kútip turmız!',
]

const AboutPage = ({ onBack }) => {
    return (
        <div className='mx-auto w-[90%] md:w-[85%] py-10 fade-up'>
            <button
                onClick={onBack}
                className='mb-8 glass px-6 py-2 text-orange-300 font-bold transition-all duration-300 hover:scale-105 hover:text-white cursor-pointer'
            >
                ← Bas bet
            </button>

            <div className='text-center'>
                <h1 className='text-3xl sm:text-5xl md:text-7xl font-extrabold text-gradient leading-tight'>About us</h1>
                <p className='mt-4 text-gray-200 max-w-2xl mx-auto'>
                    pizzashop — 2015-jıldan beri Nókis xalqına eń dámli pizzalardı jetkerip keledi.
                    Biz ushın hár bir buyırtpa — bul quwanısh hám isenim.
                </p>
            </div>

            <div className='mt-8 md:mt-12 glass p-6 sm:p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center'>
                <img className='float-anim glow-img w-full max-w-xs sm:max-w-sm mx-auto' src={img2} alt='pizzashop' />
                <div>
                    <h2 className='text-2xl sm:text-3xl font-extrabold text-gradient'>Biz kimler?</h2>
                    <p className='mt-4 text-gray-200 leading-relaxed'>
                        Biz kishi ashxanadan baslap, búgingi kúnde mıńlaǵan tilekler menen isleymiz.
                        Taza ónimler, haqıyqıy italiya retsepti hám juwshı dám — bul bizdiń tiykarǵı
                        principimiz. Hár bir pizza muhabbát penen pisiriledi.
                    </p>
                </div>
            </div>

            <h2 className='mt-12 md:mt-20 text-center text-2xl sm:text-4xl font-extrabold text-gradient'>Lokaciya</h2>

            <div className='mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6'>
                {info.map((it, i) => (
                    <div
                        key={it.title}
                        className='glass p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/30 fade-up'
                        style={{ animationDelay: `${0.08 * i}s` }}
                    >
                        <div className='text-4xl'>{it.icon}</div>
                        <h3 className='mt-3 text-lg font-bold text-orange-300'>{it.title}</h3>
                        {it.href ? (
                            <a
                                href={it.href}
                                className='mt-1 inline-block text-orange-200 font-bold text-sm hover:text-white hover:underline transition-colors duration-300'
                            >
                                {it.text}
                            </a>
                        ) : (
                            <p className='text-gray-300 text-sm mt-1'>{it.text}</p>
                        )}
                    </div>
                ))}
            </div>

            <div className='mt-8 md:mt-12 glass p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center'>
                <div className='relative rounded-2xl overflow-hidden min-h-[220px] bg-gradient-to-br from-orange-500/30 to-red-600/30 border border-orange-400/40 flex items-center justify-center'>
                    <div className='text-center'>
                        <div className='text-6xl animate-bounce'>📍</div>
                        <p className='mt-3 font-bold text-white'>Nókis, Berdaq kóshesi 24</p>
                    </div>
                </div>
                <div>
                    <h2 className='text-xl sm:text-2xl font-extrabold text-gradient'>Qalay jetip barıw?</h2>
                    <ol className='mt-4 space-y-3 text-gray-200'>
                        {steps.map((s, i) => (
                            <li key={i} className='flex gap-3'>
                                <span className='flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-r from-red-500 to-orange-400 text-white text-sm font-bold flex items-center justify-center'>
                                    {i + 1}
                                </span>
                                <span>{s}</span>
                            </li>
                        ))}
                    </ol>
                    <a
                        href='https://www.google.com/maps/search/?api=1&query=Nukus+pizzashop'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='glow-btn inline-block mt-6 w-full sm:w-auto text-center bg-gradient-to-r from-red-500 to-orange-400 text-white font-bold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105'
                    >
                        Kartada ashıw
                    </a>
                </div>
            </div>
        </div>
    )
}

export default AboutPage
