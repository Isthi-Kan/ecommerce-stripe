import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Contact = () => {
	return (
		<div className='min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 pt-10 pb-16'>
			<div className='text-center text-2xl mb-10 text-gray-900 font-semibold tracking-wide'>
				<Title text1={"CONTACT"} text2={"US"} />
			</div>

			<div className='my-10 flex flex-col justify-center md:flex-row gap-10 lg:gap-16 mb-24 max-w-6xl mx-auto'>
				<img src={assets.contactImage} alt="Contact Us" className='w-full md:w-1/2 h-auto object-cover rounded-2xl shadow-md border border-gray-100' />
				<div className='flex flex-col justify-center gap-4 md:w-2/4 text-gray-600 text-sm sm:text-base px-2 sm:px-4'>
				   <p className='font-semibold text-xl text-gray-800'>Our Store</p>
					<p className='text-gray-500 leading-relaxed'>54709 Kinniya<br/>Kinniya, Trincomalee, Srilanka</p>
					<p className='text-gray-500 leading-relaxed'>Tel: 077-970-1855 <br/>Email: contact@ourstore.com</p>
					<p className='font-semibold text-xl text-gray-800 mt-2'>Careers at Forever</p>
					<p className='text-gray-500 leading-relaxed'>Learn more about our teams and job openings.</p>

					<button className='border border-gray-800 px-8 py-3 text-sm font-medium rounded-lg text-gray-900 hover:bg-gray-900 hover:text-white transition-colors duration-200 w-fit mt-5 shadow-sm'>Explore Jobs</button>
			</div>
		</div>

		<NewsLetterBox /> 
		</div>
	)
}

export default Contact

