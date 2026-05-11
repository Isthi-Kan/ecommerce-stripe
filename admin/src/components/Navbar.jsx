
import { assets } from '../assets/assets'

const Navbar = ({setToken}) => {
  return (
    <div className='flex items-center justify-between border-b border-gray-200 bg-white px-4 py-5 shadow-sm sm:px-6 lg:px-8'>
        <img className='h-10 w-auto object-contain sm:h-10' src={assets.logo1} alt='' />
        <button onClick={()=>setToken('')} className='inline-flex items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 active:bg-gray-900 sm:px-6 sm:text-sm'>Logout</button>
    </div>
  )
}

export default Navbar