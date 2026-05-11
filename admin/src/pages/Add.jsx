import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backend_url } from '../App'
import { toast } from 'react-toastify'


const Add = ({token}) => {

  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)
  const [image5, setImage5] = useState(false)

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Men');
  const [subCategory, setSubCategory] = useState('Topwear');
  const [sizes, setSizes] = useState([]);
  const [bestSeller, setBestSeller] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const hasAnyImage = Boolean(image1 || image2 || image3 || image4 || image5);
      const hasAnySize = Array.isArray(sizes) && sizes.length > 0;

      if (!hasAnyImage && !hasAnySize) {
        toast.error('Please upload at least one image and select at least one size.');
        return;
      }

      if (!hasAnyImage) {
        toast.error('Please upload at least one product image.');
        return;
      }

      if (!hasAnySize) {
        toast.error('Please select at least one size.');
        return;
      }

      const formData = new FormData();

      formData.append('name', name);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('sizes', JSON.stringify(sizes));
      formData.append('bestseller', `${bestSeller}`);

      image1 && formData.append('image1', image1);
      image2 && formData.append('image2', image2);
      image3 && formData.append('image3', image3);
      image4 && formData.append('image4', image4);
      image5 && formData.append('image5', image5);

        const response = await axios.post(backend_url + "/api/product/add", formData, {headers:{token}})

      if(response.data.success){
        toast.success("Product added successfully");
        setName('');
        setDescription('');
        setPrice('');
        setCategory('Men');
        setSubCategory('Topwear');
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setImage5(false);
        setSizes([]);
        setBestSeller(false);
      }else{
        toast.error(response.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex w-full flex-col items-start gap-6'>
      <div>
        <p className='mb-2 text-sm font-medium text-gray-700'>Upload Image</p>

        <div className='flex flex-wrap gap-3'>
          <label htmlFor="image1">
            <img className='h-20 w-20 cursor-pointer rounded-md border border-dashed border-gray-300 bg-white p-2 object-contain transition hover:bg-gray-50' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
            <input onChange={(e) => setImage1(e.target.files[0])} type="file" id="image1" hidden />
          </label>

          <label htmlFor="image2">
            <img className='h-20 w-20 cursor-pointer rounded-md border border-dashed border-gray-300 bg-white p-2 object-contain transition hover:bg-gray-50' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
            <input onChange={(e) => setImage2(e.target.files[0])} type="file" id="image2" hidden />
          </label>

          <label htmlFor="image3">
            <img className='h-20 w-20 cursor-pointer rounded-md border border-dashed border-gray-300 bg-white p-2 object-contain transition hover:bg-gray-50' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
            <input onChange={(e) => setImage3(e.target.files[0])} type="file" id="image3" hidden />
          </label>

          <label htmlFor="image4">
            <img className='h-20 w-20 cursor-pointer rounded-md border border-dashed border-gray-300 bg-white p-2 object-contain transition hover:bg-gray-50' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
            <input onChange={(e) => setImage4(e.target.files[0])} type="file" id="image4" hidden />
          </label>

          <label htmlFor="image5">
            <img className='h-20 w-20 cursor-pointer rounded-md border border-dashed border-gray-300 bg-white p-2 object-contain transition hover:bg-gray-50' src={!image5 ? assets.upload_area : URL.createObjectURL(image5)} alt="" />
            <input onChange={(e) => setImage5(e.target.files[0])} type="file" id="image5" hidden />
          </label>


        </div>
      </div>

      <div className='w-full space-y-2'>
        <p className='text-sm font-medium text-gray-700'>Product Name</p>
        <input onChange={(e) => setName(e.target.value)} value={name} className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black' type="text" placeholder='Type here...' required />
      </div>

      <div className='w-full space-y-2'>
        <p className='text-sm font-medium text-gray-700'>Product Description</p>
        <textarea onChange={(e) => setDescription(e.target.value)} value={description} className='min-h-[120px] w-full resize-y rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black' placeholder='Write content here...' required />
      </div>

      <div className='w-full flex flex-col gap-4 sm:flex-row sm:gap-6'>
        <div>
          <p className='mb-2 text-sm font-medium text-gray-700'>Product category</p>
          <select onChange={(e) => setCategory(e.target.value)} className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black'>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className='mb-2 text-sm font-medium text-gray-700'>Sub category</p>
          <select onChange={(e) => setSubCategory(e.target.value)} className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black'>
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div>
          <p className='mb-2 text-sm font-medium text-gray-700'>Product Price</p>
          <input onChange={(e) => setPrice(e.target.value)} value={price} className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black sm:w-[140px]' type="Number" placeholder='Type here...' required/>
        </div>

      </div>

      <div>
        <p className='mb-2 text-sm font-medium text-gray-700'>Product Sizes</p>
        <div className='flex flex-wrap gap-3'>
          <div onClick={() => setSizes(prev => prev.includes("S") ? prev.filter(item => item !== "S") : [...prev, "S"])}>
            <p className={`${sizes.includes("S") ? "bg-black text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} cursor-pointer select-none rounded-md px-3 py-1.5 text-sm font-medium transition`}>S</p>
          </div>

          <div onClick={() => setSizes(prev => prev.includes("M") ? prev.filter(item => item !== "M") : [...prev, "M"])}>
            <p className={`${sizes.includes("M") ? "bg-black text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} cursor-pointer select-none rounded-md px-3 py-1.5 text-sm font-medium transition`}>M</p>
          </div>

          <div onClick={() => setSizes(prev => prev.includes("L") ? prev.filter(item => item !== "L") : [...prev, "L"])}>
            <p className={`${sizes.includes("L") ? "bg-black text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} cursor-pointer select-none rounded-md px-3 py-1.5 text-sm font-medium transition`}>L</p>
          </div>

          <div onClick={() => setSizes(prev => prev.includes("XL") ? prev.filter(item => item !== "XL") : [...prev, "XL"])}>
            <p className={`${sizes.includes("XL") ? "bg-black text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} cursor-pointer select-none rounded-md px-3 py-1.5 text-sm font-medium transition`}>XL</p>
          </div>

          <div onClick={() => setSizes(prev => prev.includes("XXL") ? prev.filter(item => item !== "XXL") : [...prev, "XXL"])}>
            <p className={`${sizes.includes("XXL") ? "bg-black text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} cursor-pointer select-none rounded-md px-3 py-1.5 text-sm font-medium transition`}>XXL</p>
          </div>

          <div onClick={() => setSizes(prev => prev.includes("XXXL") ? prev.filter(item => item !== "XXXL") : [...prev, "XXXL"])}>
            <p className={`${sizes.includes("XXXL") ? "bg-black text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} cursor-pointer select-none rounded-md px-3 py-1.5 text-sm font-medium transition`}>XXXL</p>
          </div>
        </div>
      </div>

      <div className='mt-2 flex items-center gap-2'>
        <input onChange={() => setBestSeller(prev => !prev)} checked={bestSeller} type="checkbox" id='bestseller' />
        <label className='cursor-pointer text-sm text-gray-700' htmlFor="bestseller">Add best seller</label>
      </div>
      <button type="submit" className='mt-4 w-36 rounded-md bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 active:bg-black'>ADD PRODUCT</button>
    </form>
  )
}

export default Add