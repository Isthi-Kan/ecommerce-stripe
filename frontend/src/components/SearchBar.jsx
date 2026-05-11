import React, { useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'

const SearchBar = () => {

  /* ----------------------------- Context ----------------------------- */
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext)

  /* ------------------------------ State ------------------------------ */
  const [visible, setVisible] = useState(false)

  /* ----------------------------- Router ------------------------------ */
  const location = useLocation()

  /* ----------------------------- Effects ----------------------------- */
  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  }, [location])

  /* ------------------------------ Guard ------------------------------ */
  if (!showSearch || !visible) return null

  /* --------------------------- Handlers ----------------------------- */
  const handleClose = () => {
    setSearch('')
    setShowSearch(false)
  }

  /* ------------------------------ View ------------------------------- */
  return (
    <div
      className="
        bg-white
        text-center
        rounded-xl
        shadow-[0_10px_30px_rgba(0,0,0,0.08)]
        backdrop-blur-md
        border border-gray-100
        overflow-hidden
        origin-top
        animate-[fadeDown_0.25s_cubic-bezier(0.16,1,0.3,1)]
      "
    >
      <div className="flex items-center justify-center gap-3 my-6 mx-3">

        {/* Search Input */}
        <div
          className="
            inline-flex items-center justify-between
            border border-gray-300
            px-5 py-2.5
            rounded-full
            w-[90%] sm:w-2/3 md:w-1/2
            bg-gray-50
            focus-within:border-black
            transition-all duration-200
          "
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="
              flex-1
              outline-none
              bg-transparent
              text-sm
              text-gray-700
              placeholder-gray-400
            "
          />

          <img
            src={assets.search_icon}
            alt="Search"
            className="w-4 opacity-70"
          />
        </div>

        {/* Close Icon */}
        <img
          src={assets.cross_icon}
          alt="Close"
          onClick={handleClose}
          className="
            w-5 h-5
            cursor-pointer
            opacity-70
            transition-all duration-200 ease-out
            hover:opacity-100
            hover:scale-105
            active:scale-95
          "
        />
      </div>
    </div>
  )
}

export default SearchBar
