import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
    return (
    <div className="flex flex-col sm:flex-row border border-gray-200 mt-2 mx-4 lg:mx-8 bg-white"> 
    {/* Hero Left side */}
        <div className="w-full sm:w-1/2 flex items-center justify-center px-6 py-12 sm:py-0">
            <div className="text-black text-center sm:text-left max-w-md">
                
                <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
                    <p className="w-12 h-[2px] bg-black"></p>
                    <p className="text-xs md:text-sm font-semibold tracking-widest uppercase">
                        Our Bestsellers
                    </p>
                </div>

                <h1 className="prata-regular text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
                    Latest Arrivals
                </h1>

                <div className="flex items-center justify-center sm:justify-start gap-4 cursor-pointer group">
                    <p className="font-semibold text-sm md:text-base uppercase">
                        Shop Now
                    </p>
                    <p className="w-12 h-[2px] bg-black group-hover:w-20 transition-all duration-300"></p>
                </div>

            </div>
        </div>

        {/* Hero Right side */}
        <img
        className="w-full sm:w-1/2 h-auto max-h-[320px] sm:max-h-none object-contain sm:object-cover object-center"
        src={assets.hero_img}
        alt="Hero Image"
    />
    </div>
  )
}

export default Hero
