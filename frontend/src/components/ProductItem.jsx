import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ _id, image, name, price }) => {

  const { currency } = useContext(ShopContext);
  return (

    <Link to={`/product/${_id}`} className='text-gray-700 cursor-pointer'>
        <div className='bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-3 flex flex-col'>
            <div className='w-full aspect-square flex items-center justify-center bg-gray-50 overflow-hidden'>
                <img
                  src={image[0]}
                  alt={name}
                  className='max-w-full max-h-full object-contain transition-transform duration-300 ease-in-out'
                />
            </div>
            <p className='pt-3 pb-1 text-sm font-medium truncate'>{name}</p>
            <p className='text-sm font-semibold'>{currency}{price}</p>
        </div>

    </Link>
  )
}

export default ProductItem