import { NavLink } from "react-router-dom"
import { assets } from "../assets/assets"

const Sidebar = () => {
    return (
        <div className='min-h-screen w-16 shrink-0 border-r border-gray-200 bg-white sm:w-20 md:w-64'>
            <div className='flex flex-col gap-1 p-2 text-sm md:p-4'>
                <NavLink className='group flex items-center justify-center gap-0 rounded-md px-0 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300 md:justify-start md:gap-3 md:px-3' to='/add'>
                    <img className="h-6 w-6 opacity-80 transition-opacity group-hover:opacity-100 md:h-5 md:w-5" src={assets.add_icon} alt='' />
                    <p className='hidden md:block'>Add Product</p>
                </NavLink>

                <NavLink className='group flex items-center justify-center gap-0 rounded-md px-0 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300 md:justify-start md:gap-3 md:px-3' to='/list'>
                    <img className="h-6 w-6 opacity-80 transition-opacity group-hover:opacity-100 md:h-5 md:w-5" src={assets.order_icon} alt='' />
                    <p className='hidden md:block'>List Product</p>
                </NavLink>

                <NavLink className='group flex items-center justify-center gap-0 rounded-md px-0 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300 md:justify-start md:gap-3 md:px-3' to='/orders'>
                    <img className="h-6 w-6 opacity-80 transition-opacity group-hover:opacity-100 md:h-5 md:w-5" src={assets.order_icon} alt='' />
                    <p className='hidden md:block'>Orders</p>
                </NavLink>
            </div>

        </div>
    )
}

export default Sidebar