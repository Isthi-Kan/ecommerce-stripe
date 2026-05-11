import React from 'react'
import { assets } from '../assets/assets'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className="bg-gray-50 border-t border-gray-300">

        <div className="flex flex-col items-center sm:flex-row sm:items-start sm:justify-between gap-10 sm:gap-16 
                        px-6 sm:px-12 lg:px-24 
                        py-12 text-sm text-center sm:text-left">

            {/* Company Info */}
            <div className="space-y-4 sm:w-2/5">
                <img src={assets.logo2} alt="" className="w-32 mx-auto sm:mx-0"/>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                {/* Social Icons */}
                <div className="flex justify-center sm:justify-start gap-4 mt-2">
                    <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors duration-200">
                        <FaFacebookF size={18}/>
                    </a>
                    <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors duration-200">
                        <FaTwitter size={18}/>
                    </a>
                    <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors duration-200">
                        <FaInstagram size={18}/>
                    </a>
                    <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors duration-200">
                        <FaLinkedinIn size={18}/>
                    </a>
                </div>
            </div>

            {/* Company Links */}
            <div className="space-y-5 sm:w-1/5">
                <p className="text-xs font-bold tracking-widest uppercase text-gray-700">
                    Company
                </p>
                <ul className="flex flex-col gap-3 text-gray-500">
                    <li className="cursor-pointer hover:text-gray-900 transition-colors duration-200">Home</li>
                    <li className="cursor-pointer hover:text-gray-900 transition-colors duration-200">About us</li>
                    <li className="cursor-pointer hover:text-gray-900 transition-colors duration-200">Delivery</li>
                    <Link to="/privacy-policy" className="hover:text-gray-900 transition-colors duration-200">Privacy policy</Link>
                </ul>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-5 sm:w-1/5">
                <p className="text-xs font-bold tracking-widest uppercase text-gray-700">
                    Get in touch
                </p>
                <ul className="flex flex-col gap-3 text-gray-500">
                    <li className="cursor-pointer hover:text-gray-900 transition-colors duration-200">Contact us</li>
                    <li className="cursor-pointer hover:text-gray-900 transition-colors duration-200">+94 77 369 8457</li>
                </ul>
            </div>

        </div>

        {/* Footer Bottom */}
        <div>
            <hr className="border-gray-300"/>
            <p className="py-5 sm:py-6 text-xs sm:text-sm tracking-wide text-gray-500 text-center">
                © 2024 Your Company. All rights reserved.
            </p>
        </div>

    </div>
  )
}

export default Footer
