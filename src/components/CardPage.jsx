import { useState } from 'react'

const CardPage = ({ onBack }) => {
    const [form, setForm] = useState({ number: '', name: '', exp: '', cvv: '', amount: '' })
    const [paid, setPaid] = useState(false)

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const submit = (e) => {
        e.preventDefault()
        setPaid(true)
    }

    if (paid) {
        return (
            <div className='mx-auto w-[90%] md:w-[85%] py-12 md:py-20 text-center fade-up'>
                <div className='glass max-w-md mx-auto p-6 sm:p-12'>
                    <div className='text-6xl'>✅</div>
                    <h1 className='mt-6 text-2xl sm:text-3xl font-extrabold text-gradient'>Tólem qabıl etildi!</h1>
                    <p className='mt-3 text-gray-200'>Buyırtpańız ushın raxmet. Tez arada baylanısamız.</p>
                    <button
                        onClick={onBack}
                        className='glow-btn mt-8 bg-gradient-to-r from-red-500 to-orange-400 text-white font-bold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer'
                    >
                        Bas betke qaytıw
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className='mx-auto w-[90%] md:w-[85%] py-10 fade-up'>
            <button
                onClick={onBack}
                className='mb-8 glass px-6 py-2 text-orange-300 font-bold transition-all duration-300 hover:scale-105 hover:text-white cursor-pointer'
            >
                ← Artqa
            </button>

            <div className='text-center'>
                <h1 className='text-3xl sm:text-5xl md:text-6xl font-extrabold text-gradient leading-tight'>Karta toldırıw</h1>
                <p className='mt-4 text-gray-200 max-w-xl mx-auto'>Karta maǵlıwmatların kiritiń hám buyırtpanı tastıyıqlań.</p>
            </div>

            <form onSubmit={submit} className='glass max-w-lg mx-auto mt-8 md:mt-10 p-5 sm:p-8 space-y-5'>
                <div>
                    <label className='block text-orange-300 font-bold mb-2'>Karta nomeri</label>
                    <input
                        name='number'
                        value={form.number}
                        onChange={change}
                        placeholder='0000 0000 0000 0000'
                        maxLength={19}
                        required
                        className='w-full bg-black/30 border border-orange-400/40 rounded-full px-5 py-3 text-white outline-none focus:border-orange-400 transition-colors duration-300'
                    />
                </div>

                <div>
                    <label className='block text-orange-300 font-bold mb-2'>Karta iyesi</label>
                    <input
                        name='name'
                        value={form.name}
                        onChange={change}
                        placeholder='ATI FAMILIYA'
                        required
                        className='w-full bg-black/30 border border-orange-400/40 rounded-full px-5 py-3 text-white outline-none focus:border-orange-400 transition-colors duration-300'
                    />
                </div>

                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-orange-300 font-bold mb-2'>Amal waqtı</label>
                        <input
                            name='exp'
                            value={form.exp}
                            onChange={change}
                            placeholder='MM/YY'
                            maxLength={5}
                            required
                            className='w-full bg-black/30 border border-orange-400/40 rounded-full px-5 py-3 text-white outline-none focus:border-orange-400 transition-colors duration-300'
                        />
                    </div>
                    <div>
                        <label className='block text-orange-300 font-bold mb-2'>CVV</label>
                        <input
                            name='cvv'
                            value={form.cvv}
                            onChange={change}
                            placeholder='***'
                            maxLength={3}
                            required
                            className='w-full bg-black/30 border border-orange-400/40 rounded-full px-5 py-3 text-white outline-none focus:border-orange-400 transition-colors duration-300'
                        />
                    </div>
                </div>

                <div>
                    <label className='block text-orange-300 font-bold mb-2'>Summa (сум)</label>
                    <input
                        name='amount'
                        value={form.amount}
                        onChange={change}
                        placeholder='50 000'
                        required
                        className='w-full bg-black/30 border border-orange-400/40 rounded-full px-5 py-3 text-white outline-none focus:border-orange-400 transition-colors duration-300'
                    />
                </div>

                <button
                    type='submit'
                    className='glow-btn w-full bg-gradient-to-r from-red-500 to-orange-400 text-white text-xl font-bold py-4 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer'
                >
                    Tolaw
                </button>
            </form>
        </div>
    )
}

export default CardPage
