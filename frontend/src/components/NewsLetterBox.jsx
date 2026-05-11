import React from 'react'

const NewsLetterBox = () => {

  const onSubmitHandler = (event) => {
    event.preventDefault();
    // Handle form submission logic here
  }

  return (
    <div className='text-center py-14 px-4 bg-gray-50 rounded-2xl'>
  <p className='text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight'>
    Subscribe now & get 20% off
  </p>

  <p className='text-gray-500 mt-4 text-sm sm:text-base max-w-xl mx-auto'>
    Lorem Ipsum text of the printing and typesetting industry.
  </p>

  <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-2 mx-auto mt-8 bg-white border border-gray-200 rounded-full px-3 py-1 shadow-sm focus-within:ring-2 focus-within:ring-black transition'>
    <input 
      type="email" 
      placeholder='Enter your email' 
      className='w-full sm:flex-1 bg-transparent outline-none px-3 text-sm text-gray-700 placeholder-gray-400' 
      required
    />

    <button 
      type="submit" 
      className='bg-black text-white text-xs sm:text-sm font-medium px-8 py-3 rounded-full hover:bg-gray-800 transition'>
      SUBSCRIBE
    </button>
  </form>
</div>

  )
}

export default NewsLetterBox