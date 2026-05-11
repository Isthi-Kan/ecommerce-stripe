import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProduct from '../components/RelatedProduct';

const Product = () => {

	const { productId } = useParams();
	const { products, currency, addToCart } = useContext(ShopContext);
	const [productData, setProductData] = useState(false);
	const [image, setImage] = useState('');
	const [size, setSize] = useState('');

	const fetchProductData = async () => {

		products.map((item) => {
			if (item._id === productId) {
				setProductData(item);
				setImage(item.image[0]);
				return null;
			}
		})

	}

	useEffect(() => {
		fetchProductData();
	}, [productId, products]);


	return productData ? (
		<div className="pt-6 sm:pt-12 transform transition-all duration-700 ease-out 
	                opacity-100 translate-y-0">


			{/* ------------------ Product Data ----------------- */}

			<div className='flex gap-6 sm:gap-12 flex-col sm:flex-row'>
				{/* ------------------ Product Images ----------------- */}
				<div className='flex-1 flex flex-row gap-4'>

					<div className='flex flex-col gap-3 overflow-y-auto sm:overflow-y-auto max-h-72 sm:max-h-[540px]
	                  sm:w-[18%] w-[18%] pr-1 scrollbar-thin scrollbar-thumb-gray-300'>
						{
							productData.image.map((item, index) => (
								<img
									onClick={() => setImage(item)}
									key={index}
									src={item}
									alt=""
									className='w-16 h-16 sm:w-full sm:h-auto aspect-square object-cover flex-shrink-0 
                     cursor-pointer rounded-lg border border-gray-200
                     hover:border-black transition'
								/>
							))
						}
					</div>

					<div className='w-full sm:w-[80%] aspect-square bg-gray-50 
                  rounded-xl border border-gray-200
					  flex items-center justify-center max-w-[260px] mx-auto sm:max-w-none sm:mx-0'>
						<img
							src={image}
							alt=""
							className='max-w-full max-h-64 sm:max-h-full object-contain 
                 transition-transform duration-300 hover:scale-98'
						/>
					</div>

				</div>


				{/* ------------- Product Details -------------- */}
				<div className='flex-1 space-y-3 sm:space-y-5 text-xs sm:text-base'>

					<h1 className='font-semibold text-lg sm:text-2xl md:text-3xl text-gray-900'>
						{productData.name}
					</h1>

					<div className='flex items-center gap-1'>
						<img src={assets.star_icon} alt="" className='w-3 h-3' />
						<img src={assets.star_icon} alt="" className='w-3 h-3' />
						<img src={assets.star_icon} alt="" className='w-3 h-3' />
						<img src={assets.star_icon} alt="" className='w-3 h-3' />
						<img src={assets.star_icon} alt="" className='w-3 h-3' />
						<p className='pl-1 sm:pl-2 text-[10px] sm:text-sm text-gray-500'>(122 reviews)</p>
					</div>

					<p className='text-xl sm:text-3xl font-semibold text-gray-900'>
						{currency}{productData.price}
					</p>

					<p className='text-gray-600 text-xs sm:text-base leading-relaxed md:w-4/5'>
						{productData.description}
					</p>

					<div className='flex flex-col gap-2 my-4 sm:gap-4 sm:my-8'>
						<p className='text-[11px] sm:text-xs font-semibold tracking-wide text-gray-700 uppercase'>Select Size</p>
						<div className='flex items-center gap-2 sm:flex-col sm:items-start'>
							<div className='flex gap-2 flex-nowrap overflow-x-auto sm:overflow-visible max-w-[200px] sm:max-w-none pr-2 py-1 rounded-md bg-gray-50 sm:bg-transparent border border-gray-400 sm:border-none scrollbar-thin scrollbar-thumb-gray-300'>
								{productData.sizes.map((item, index) => (
									<button
										onClick={() => setSize(item)}
										key={index}
										className={`border py-1 px-3 sm:py-2 sm:px-4 bg-gray-100 text-xs sm:text-sm flex-shrink-0 ${size === item ? 'border-orange-500' : ''}`}
									>
										{item}
									</button>
								))}
							</div>
							<button
								onClick={() => addToCart(productData._id, size)}
								className='ml-auto sm:ml-0 mt-0 sm:mt-6 bg-black text-white px-7 py-2 text-[11px] sm:px-10 sm:py-3 sm:text-sm font-medium rounded-md hover:bg-gray-800 active:scale-95 transition'
							>
								<span className='block sm:inline'>ADD TO</span>{' '}
								<span className='block sm:inline'>CART</span>
							</button>
						</div>
					</div>

					<hr className='mt-8 border-gray-200 sm:w-4/5' />

					<div className='text-sm text-gray-500 mt-5 flex flex-col gap-2'>
						<p>✔ 100% Original product</p>
						<p>✔ Cash on delivery available</p>
						<p>✔ Easy returns & exchanges</p>
					</div>

				</div>

			</div>
			{/* ------------ Description & Reviews ------------ */}
<div className='mt-20'>

  <div className='flex border-b border-gray-200'>
    <b className='px-6 py-3 text-sm font-semibold text-gray-900 
                  border-b-2 border-black'>
      Description
    </b>
    <p className='px-6 py-3 text-sm text-gray-500 cursor-pointer 
                  hover:text-gray-900 transition'>
      Reviews (122)
    </p>
  </div>

  <div className='flex flex-col gap-4 border border-gray-200 
                  rounded-b-lg px-6 py-6 text-sm 
                  text-gray-600 leading-relaxed bg-gray-50'>
    <p>
      An e-commerce platform providing a wide range of products with secure
      payment options and reliable delivery services.
    </p>
    <p>
      Our e-commerce website offers a seamless shopping experience with a
      diverse selection of products, secure payment options, and reliable
      delivery services.
    </p>
  </div>

</div>


			{/* -------------- display related products ------------ */}

			<RelatedProduct category={productData.category} subCategory={productData.subCategory} />


		</div>
	) : <div className='opacity-0'></div>
}

export default Product

