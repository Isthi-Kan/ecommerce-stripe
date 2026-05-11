import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'


const Orders = () => {

  const { backend_url, token, currency } = useContext(ShopContext)

  const [orderData, setOrderData] = useState([])

  const loadOrderData = async () => {
    try {
      if (!token) {
        return null;
      }

      const response = await axios.post(backend_url + '/api/order/userorders', {}, {headers: {token}});
      
      if (response.data.success) {
        let allOrdersItem = [];
        response.data.orders.map((order) => {
          order.items.map((item) => {
            item['status'] = order.status;
            item['payment'] = order.payment;
            item['paymentMethod'] = order.paymentMethod || '—';
            item['date'] = order.date;
            allOrdersItem.push(item);
          });
        });
        
        setOrderData(allOrdersItem.reverse());
        
      }else{
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error('Error fetching order data:', error);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className='min-h-screen pt-16 bg-gray-50 px-4 sm:px-6 lg:px-8'>

      <div className='text-2xl font-semibold text-gray-900 tracking-wide mb-8'>
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      <div className='max-w-5xl mx-auto space-y-4'>
        {
          orderData.map((item, index) => (
            <div key={index} className="py-4 px-4 sm:px-6 bg-white border border-gray-200 rounded-xl text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm hover:shadow-md transition-shadow duration-200">

              <div className='flex items-start gap-5 text-sm'>
                <img src={item.image[0]} alt="" className='w-16 sm:w-20 rounded-lg object-cover border border-gray-100' />
                <div>
                  <p className='font-semibold text-gray-900'>{item.name}</p>
                  <div className='flex flex-wrap items-center gap-3 mt-2 text-sm sm:text-base text-gray-700'>
                    <p className='text-lg font-semibold text-gray-900'>{currency}{item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>
                  <p className='mt-2 text-xs sm:text-sm text-gray-500'>Date: <span className='text-gray-400'>{new Date(item.date).toLocaleDateString()}</span></p>

                  <p className='mt-2 text-xs sm:text-sm text-gray-500'>Payment method: <span className='text-gray-400'>{item.paymentMethod || '—'}</span></p>
                </div>
              </div>

              <div className='md:w-1/2 flex items-center justify-between md:justify-end gap-4'>
                <div className='flex items-center gap-2'>
                  <span className='w-2 h-2 rounded-full bg-emerald-500'></span>
                  <p className='text-xs sm:text-sm md:text-base text-emerald-600 font-medium'>{item.status || '—'}</p>

                </div>
                <button onClick={loadOrderData} className='border border-gray-300 px-4 py-2 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-colors duration-200'>Track Order</button>

              </div>

            </div>
          ))
        }
      </div>

    </div>
  )
}

export default Orders