import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { backend_url, currency } from '../App'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'


const Orders = ({ token }) => {

  const [orders, setOrders] = useState([])

  const fetchAllOrders = async () => {

    if (!token) {
      return null;
    }

    try {

      const response = await axios.post(backend_url + '/api/order/list', {}, { headers: { token } });

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);

      }

    } catch (error) {
      toast.error('Error fetching orders: ' + error.message);
    }

  }

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(backend_url + '/api/order/status', { orderId, status: event.target.value }, { headers: { token } });

      if(response.data.success){
        await fetchAllOrders()
      }
    } catch (error) {
      console.log(error)
      toast.error(response.data.message);
    }

  }

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className='w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
      <h3 className='text-lg sm:text-xl font-semibold text-gray-800 mb-4'>Order Page</h3>

      <div className='space-y-4'>
        {
          orders.map((order, index) => (
            <div key={index} className='flex flex-col gap-4 bg-white border border-gray-200 rounded-lg p-4 sm:p-5 shadow-sm sm:flex-row sm:items-start'>
              <div className='flex-1 min-w-0 space-y-2'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-gray-100'>
                  {Object.values(
                    order.items.reduce((acc, item) => {
                      const key = item._id || item.productId || item.name;
                      if (!acc[key]) {
                        acc[key] = {
                          name: item.name,
                          image: item.image,
                          sizes: {}
                        };
                      }
                      const sizeKey = item.size || 'default';
                      acc[key].sizes[sizeKey] = (acc[key].sizes[sizeKey] || 0) + (item.quantity || 0);
                      return acc;
                    }, {})
                  ).map((group, index) => (
                    <div key={index} className='flex items-center gap-3 rounded-md border border-gray-100 bg-gray-50 p-2'>
                      <img className='w-12 h-12 rounded-md object-cover bg-white border border-gray-200' src={(Array.isArray(group.image) ? group.image[0] : group.image) || assets.upload_area} alt="" />
                      <div className='min-w-0'>
                        <p className='text-sm font-medium text-gray-900 truncate'>{group.name}</p>
                        <p className='text-xs text-gray-600'>
                          {Object.entries(group.sizes)
                            .filter(([size]) => size !== 'default')
                            .map(([size, qty]) => `${size}-${qty}`)
                            .join(' , ') || `Quantity-${group.sizes.default || 0}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className='text-sm font-semibold text-gray-800'>{order.address.firstName + " " + order.address.lastName}</p>
                <div className='text-sm text-gray-600'>
                  <p className='leading-5'>{order.address.street + ","} </p>
                  <p className='leading-5'>{order.address.city + ", " + order.address.district + ", " + order.address.country + ", " + order.address.zipCode}</p>
                </div>
                <p className='text-sm text-gray-700'>{order.address.phone}</p>
              </div>

              <div className='text-sm text-gray-700 space-y-1 sm:ml-auto sm:text-right'>
                <p className='whitespace-nowrap'>Items : {order.items.length}</p>
                <p className='whitespace-nowrap'>Method : {order.paymentMethod}</p>
                <p className='whitespace-nowrap'>Payment : {order.payment ? 'Done' : 'Pending'}</p>
                <p className='whitespace-nowrap'>Date : {new Date(order.date).toLocaleDateString()}</p>
              </div>
              <p className='text-base font-semibold text-gray-900 whitespace-nowrap'>{currency}{order.amount}</p>

              <select onChange={(event)=>statusHandler(event, order._id)} value={order.status} className='w-full sm:w-56 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-200'>
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))
        }
      </div>
       
    </div>
  )
}

export default Orders