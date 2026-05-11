import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';

const CartTotal = () => {

  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);
  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 text-center">
        <Title text1={'CART'} text2={'TOTALS'} />
      </div>

      <div className="mt-2 flex flex-col gap-3 text-sm text-gray-700">
        <div className="flex items-center justify-between">
          <p className="text-gray-500">Subtotal</p>
          <p className="font-medium text-gray-900">
            {currency} {getCartAmount()}.00
          </p>
        </div>
        <hr className="my-1 border-gray-200" />

        <div className="flex items-center justify-between">
          <p className="text-gray-500">Shipping Fee</p>
          <p className="font-medium text-gray-900">
            {currency} {delivery_fee}.00
          </p>
        </div>
        <hr className="my-1 border-gray-200" />

        <div className="mt-1 flex items-center justify-between text-base font-semibold text-gray-900 md:text-lg">
          <p>Total</p>
          <p className="text-right">
            {currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}.00
          </p>
        </div>
      </div>
    </div>
  )
}

export default CartTotal