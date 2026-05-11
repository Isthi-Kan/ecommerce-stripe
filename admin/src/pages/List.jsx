import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backend_url, currency } from '../App'
import { toast } from 'react-toastify'

const List = ({ token }) => {

  const [list, setList] = useState([])

  const fetchList = async () => {
    try {
      // Simulate an API call
      const response = await axios.get(backend_url + '/api/product/list');
      if(response.data.success){
        setList(response.data.products);
      }
      else{
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error.message);
    }
  }
   
  const removeProduct = async (id) => {
    try {
      const response = await axios.post(backend_url + '/api/product/remove', {id}, {headers: {token}});

      if(response.data.success){
        toast.success(response.data.message);
        await fetchList();
      }else{
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error.message);
    }

  }
     useEffect(() => {
    fetchList()
  }, [])


  return (
    <>
    <p className='mb-4 text-lg font-semibold text-gray-900'>All Products</p>
    <div className='flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm'>
      {/* ----------List Table Title ---------- */}

      <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center border-b border-gray-200 bg-gray-50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-600'>
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b className='text-center'>Action</b>
      </div>

      {/* ----------List Products ---------- */}

      {
        list.map((item, index) => (
          <div key={index} className='grid grid-cols-[1fr_3fr_1fr] items-center gap-3 border-b border-gray-100 px-4 py-3 text-sm transition hover:bg-gray-50 md:grid-cols-[1fr_3fr_1fr_1fr_1fr] last:border-b-0'>
            <img src={item.image?.[0] || item.images?.[0] || ''} alt='' className='h-12 w-12 rounded-md border border-gray-200 bg-gray-100 object-cover' />
            <p className='font-medium text-gray-900'>{item.name}</p>
            <p className='text-gray-600'>{item.category}</p>
            <p className='font-medium text-gray-900'>{currency}{Number(item.price || 0).toFixed(2)}</p>
            <div className='text-right md:text-center'>
              <button onClick={()=>removeProduct(item._id)} className='inline-flex items-center justify-center rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2'>
                Remove
              </button>
            </div>
          </div>
        ))
      }
    </div>
      
    </>
  )
}

export default List