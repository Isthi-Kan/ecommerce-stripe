import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'


const Navbar = () => {
  const [visible, setVisible] = React.useState(false);
  const [isCartBouncing, setIsCartBouncing] = React.useState(false);
  const { setShowSearch, getCartCount, cartEventCount, token, setToken, setCartItems, navigate } = useContext(ShopContext);

  const logout = () => {
    navigate('/login');
    localStorage.removeItem('token');
    localStorage.removeItem('cartItems');
    setToken('');
    setCartItems({});
    setIsCartBouncing(false);
    

  }

  // const navigate = useNavigate();

  React.useEffect(() => {
    if (!cartEventCount) return;

    setIsCartBouncing(true);

    // Play cart add sound (place cart-add.mp3 under public/sounds/)
    const audio = new Audio(assets.add_sound);
    audio.volume = 0.45;
    audio.play().catch(() => {
      // Ignore autoplay or loading errors silently
    });

    const timer = setTimeout(() => {
      setIsCartBouncing(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [cartEventCount]);

  return (
  <div className='flex items-center justify-between font-medium pt-0 pb-0 mb-0'>
      <Link to="/">
         <img src={assets.logo1} alt="" className='w-32'/>
      </Link>

    <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
     
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>HOME</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      
     
        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>COLLECTION</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      
        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      
        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>CONTACT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      
    </ul>  

    <div className='flex items-center gap-4 mr-4'>
       <img
         onClick={() => {
           setShowSearch(true);
           navigate('/collection');
         }}
         src={assets.search_icon}
         className='w-5 cursor-pointer'
         alt=''
       />
       
       <div className='group relative'>
        <img onClick={() => token? null:navigate('/login')} src={assets.profile_icon} className='w-8 cursor-pointer rounded-full border border-gray-200 hover:border-gray-400 transition-colors duration-200' alt='' />

        {/* Dropdown menu */}
         
         {token &&  
         <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4 z-30'>
            <div className='flex flex-col gap-1.5 w-40 py-3 px-3 bg-white text-gray-600 rounded-lg shadow-lg border border-gray-100 text-sm'>
                <p className="cursor-pointer px-3 py-1.5 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150">My Profile</p>
                <p onClick={() => navigate('/orders')} className="cursor-pointer px-3 py-1.5 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150">Orders</p>
                <p onClick={logout} className="cursor-pointer px-3 py-1.5 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150">Logout</p>

            </div>
         </div>}
       </div>

      <Link to="/cart" className={`relative ${isCartBouncing ? 'cart-bounce' : ''}`}>
         <img src={assets.cart_icon} className='w-6 min-w-5 cursor-pointer' alt='' />
         <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
       </Link>
       <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-6 cursor-pointer sm:hidden' alt='' />

    </div>  

    {/* Sidebar menu for small screen */}
<div
  className={`fixed top-0 right-0 h-full z-50 bg-white shadow-xl overflow-hidden
  transition-all duration-300 ease-in-out
  ${visible ? 'w-64' : 'w-0'}`}
>
  <div className="flex flex-col h-full text-gray-700">

    {/* Header */}
    <div
      onClick={() => setVisible(false)}
      className="flex items-center gap-3 px-5 py-4 border-b cursor-pointer hover:bg-gray-50"
    >
      <img
        src={assets.drop_icon}
        className="h-4 rotate-90"
        alt="back"
      />
      <p className="text-sm font-medium">Back</p>
    </div>

    {/* Menu Links */}
    <NavLink
      onClick={() => setVisible(false)}
      to="/"
      className="px-6 py-3 text-sm font-medium border-b hover:bg-gray-100 transition"
    >
      HOME
    </NavLink>

    <NavLink
      onClick={() => setVisible(false)}
      to="/collection"
      className="px-6 py-3 text-sm font-medium border-b hover:bg-gray-100 transition"
    >
      COLLECTION
    </NavLink>

    <NavLink
      onClick={() => setVisible(false)}
      to="/about"
      className="px-6 py-3 text-sm font-medium border-b hover:bg-gray-100 transition"
    >
      ABOUT
    </NavLink>

    <NavLink
      onClick={() => setVisible(false)}
      to="/contact"
      className="px-6 py-3 text-sm font-medium border-b hover:bg-gray-100 transition"
    >
      CONTACT
    </NavLink>

  </div>
</div>

    </div>
  )
}

export default Navbar