import React, { useContext, useEffect, useState } from 'react'
import Title from '../components/Title';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';

const Cart = () => {

  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  useEffect(() => {

    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item]
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);


  return (
    <div className='pt-11'>

      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div>
        {cartData.map((item, index) => {
          const productData = products.find((product) => product._id === item._id);

          return (
            <div
              key={index}
              className="py-4 sm:py-5 border-b last:border-b-0 text-gray-800 
             grid grid-cols-[minmax(0,4fr)_auto] sm:grid-cols-[minmax(0,4fr)_auto_auto] 
             items-center gap-4 sm:gap-6 bg-white rounded-lg shadow-sm 
             hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start gap-4 sm:gap-6">
                <img
                  src={productData.image[0]}
                  alt=""
                  className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md 
                 border border-gray-200 bg-gray-50"
                />
                <div>
                  <p className="text-sm sm:text-base font-semibold text-gray-900">
                    {productData.name}
                  </p>
                  <div className="flex items-center gap-3 sm:gap-5 mt-1 sm:mt-2">
                    <p className="text-sm sm:text-base font-semibold text-gray-900">
                      {currency}{productData.price}
                    </p>
                    <p className="px-2 sm:px-3 sm:py-1 text-xs sm:text-sm rounded-full 
                      border border-gray-300 bg-gray-50 text-gray-700">
                      {item.size}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-4">
                <input
                  onChange={(e) => e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id, item.size, Number(e.target.value))}
                  type="number"
                  min={1}
                  value={item.quantity}
                  className="w-14 sm:w-16 px-2 py-1 border border-gray-300 rounded-md 
             text-center text-sm bg-white 
             focus:outline-none focus:ring-2 focus:ring-black/5 
             focus:border-gray-500"
                />

                <img onClick={() => updateQuantity(item._id, item.size, 0)}
                  src={assets.bin_icon}
                  alt=""
                  className="w-9 h-9 p-2 rounded-full cursor-pointer 
                 border border-gray-200 bg-gray-50 text-gray-500 
                 hover:bg-red-50 hover:border-red-200 hover:scale-105 
                 transition-transform transition-colors duration-150 mr-2 sm:mr-0"
                />
              </div>
            </div>

          )
        })

        }

      </div>

      <div className="mt-12 flex justify-center md:justify-end">
        <div className="w-full max-w-md">
          <CartTotal />

          <div className="mt-6 flex justify-end">
            <button
              onClick={() => navigate('/place-order')}
              className="inline-flex items-center justify-center rounded-lg bg-black px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-sm
       	transition-all duration-150 hover:bg-gray-900 hover:shadow-md
       	focus:outline-none focus:ring-2 focus:ring-black/10 focus:ring-offset-1"
            >
              CHECKOUT
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Cart