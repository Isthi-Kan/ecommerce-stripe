import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
	return (
		<div className='min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 pt-10 pb-16'>
			<div className='text-2xl text-center mb-10 text-gray-900 font-semibold tracking-wide'>
				<Title text1={"ABOUT"} text2={"US"} />
			</div>

			<div className='my-10 flex flex-col md:flex-row gap-12 lg:gap-16 items-center max-w-6xl mx-auto'>
				<img src={assets.womantop3} alt="" className='w-full md:w-1/2 h-auto object-cover rounded-2xl shadow-md border border-gray-100' />

				<div className='flex flex-col justify-center gap-4 md:w-2/4 text-gray-600 text-sm sm:text-base'>
				<p>We are a clothing store dedicated to offering stylish, high-quality apparel that combines comfort with modern trends.</p> 
				
				<p>Our mission is to help you express your unique personality through fashion that feels as good as it looks.</p>
				<b className='text-gray-900 text-lg mt-2'>Our Mission</b>
				<p>To provide our customers with a diverse range of clothing options that cater to various styles and preferences, ensuring everyone finds something they love.</p>
				</div>
			</div>

			<div className='text-xl py-6 text-center text-gray-900 font-semibold tracking-wide'>
			<Title text1={"WHY"} text2={"CHOOSE US"} />
			</div>

			<div className='flex flex-col md:flex-row text-sm mb-20 gap-6 md:gap-4 max-w-6xl mx-auto'>
				<div className='flex-1 border border-gray-200 bg-white px-8 md:px-10 py-8 sm:py-10 flex flex-col gap-3 rounded-2xl shadow-sm'>
					<b>Quality Assurance:</b>
					<p className='text-gray-600 leading-relaxed'>We prioritize quality in every piece of clothing we offer, ensuring durability and comfort.</p>
				</div>
				<div className='flex-1 border border-gray-200 bg-white px-8 md:px-10 py-8 sm:py-10 flex flex-col gap-3 rounded-2xl shadow-sm'>
					<b>Convenience:</b>
					<p className='text-gray-600 leading-relaxed'>Shop from the comfort of your home with our easy-to-navigate online store and fast shipping options.</p>
				</div>
				<div className='flex-1 border border-gray-200 bg-white px-8 md:px-10 py-8 sm:py-10 flex flex-col gap-3 rounded-2xl shadow-sm'>
					<b>Exceptional Customer Service:</b>
					<p className='text-gray-600 leading-relaxed'>Our dedicated support team is here to assist you with any questions or concerns, ensuring a smooth shopping experience.</p>
				</div>
			</div>
			<NewsLetterBox />
		</div>
	)
}

export default About

