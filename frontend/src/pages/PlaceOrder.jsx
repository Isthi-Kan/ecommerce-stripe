import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {

	const [methode, setMethode] = useState('cod');
		const { navigate, backend_url, token, setToken, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext);
	const [formData, setFormData] = useState({
		firstName: '',
		lastName: '',
		email: '',
		street: '',
		city: '',
		district: '',
		zipCode: '',
		country: '',
		phone: '',
	});

	const onChangeHandler = (e) => {
		const name = e.target.name;
		const value = e.target.value;

		setFormData(data => ({ ...data, [name]: value }))

	}

	const onSubmitHandler = async (e) => {
		e.preventDefault();

		if (!token) {
			toast.error('Please login to place your order');
			navigate('/login');
			return;
		}

		try {
			let orderItems = [];

			for (const items in cartItems) {
				for (const item in cartItems[items]) {
					if (cartItems[items][item] > 0) {
						const itemInfo = structuredClone(products.find(product => product._id === items));

						if (itemInfo) {
							itemInfo.size = item;
							itemInfo.quantity = cartItems[items][item];
							orderItems.push(itemInfo);

						}
					}
				}
			}

			let orderData = {
				address: formData,
				items: orderItems,
				amount: getCartAmount() + delivery_fee,
			}

			switch (methode) {

				//API calls for COD
				case 'cod':
					const response = await axios.post(backend_url + '/api/order/place', orderData, { headers: { token } });
					if (response.data.success) {
						setCartItems({});
						navigate('/orders');
					} else {
						toast.error(response.data.message);
					}
					break;

				case 'stripe':
					const responseStripe = await axios.post(backend_url + '/api/order/stripe', orderData, { headers: { token } });
					if (responseStripe.data.success) {
						const { session_url } = responseStripe.data;
						window.location.replace(session_url);
					} else {
						toast.error(responseStripe.data.message);
					}
					break;

				default:
					break;

			}


		} catch (error) {
			console.log(error);
			if (error?.response?.status === 401) {
				try { localStorage.removeItem('token'); } catch {}
				setToken('');
				setCartItems({});
				navigate('/login');
				toast.error('Session expired. Please login again.');
				return;
			}
			const message = error?.response?.data?.message || error.message;
			toast.error(message);
		}
	}


	return (
		<form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh]'>

			{/* ------------ Left Side ------------- */}
			<div className='flex flex-col gap-5 w-full sm:max-w-[520px] rounded-xl border border-gray-200 bg-white p-5 shadow-sm'>

				<div className='text-xl sm:text-2xl font-semibold text-gray-900'>
					<Title text1={'DELIVERY'} text2={'INFORMATION'} />
				</div>

				<div className='flex flex-col sm:flex-row gap-3'>
					<input required onChange={onChangeHandler} name='firstName' value={formData.firstName}
						type="text"
						placeholder='First Name'
						className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition'
					/>
					<input required onChange={onChangeHandler} name='lastName' value={formData.lastName}
						type="text"
						placeholder='Last Name'
						className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition'
					/>
				</div>
				<input required onChange={onChangeHandler} name='email' value={formData.email} className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition' type="email" placeholder='Email Address' />

				<input required onChange={onChangeHandler} name='street' value={formData.street} className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition' type="text" placeholder='Street' />

				<div className='flex flex-col sm:flex-row gap-3'>
					<input required onChange={onChangeHandler} name='city' value={formData.city}
						type="text"
						placeholder='City'
						className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition'
					/>
					<input required onChange={onChangeHandler} name='district' value={formData.district}
						type="text"
						placeholder='District'
						className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition'
					/>
				</div>

				<div className='flex flex-col sm:flex-row gap-3'>
					<input required onChange={onChangeHandler} name='zipCode' value={formData.zipCode}
						type="number"
						placeholder='Zip Code'
						className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition'
					/>
					<input required onChange={onChangeHandler} name='country' value={formData.country}
						type="text"
						placeholder='Country'
						className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition'
					/>
				</div>

				<input required onChange={onChangeHandler} name='phone' value={formData.phone}
					type="number"
					placeholder='Phone'
					className='w-full rounded-lg border border-gray-300 bg-gray-50 py-2 px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-500 transition'
				/>
			</div>

			{/* ------------ Right Side ------------- */}
			<div className='mt-8'>
				<div className='mt-8 min-w-80'>
					<CartTotal />
				</div>

				<div className="mt-12 space-y-4">
					<Title text1={'PAYMENT'} text2={'METHOD'} />
					{/* ----------- Payment Options --------------- */}
					<div className="mt-3 flex flex-col gap-3 lg:flex-row">
						<div
							onClick={() => setMethode('stripe')}
							className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 px-4 cursor-pointer
							transition hover:border-gray-400 hover:shadow-md"
						>
							<p className={`min-w-3.5 h-3.5 rounded-full border ${methode === 'stripe' ? 'bg-green-400 border-green-500 shadow-inner' : 'border-gray-400'}`}></p>
							<img src={assets.stripe_logo} alt="" className='h-5 mx-4' />
						</div>
						<div
							onClick={() => setMethode('cod')}
							className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 px-4 cursor-pointer
							transition hover:border-gray-400 hover:shadow-md"
						>
							<p className={`min-w-3.5 h-3.5 rounded-full border ${methode === 'cod' ? 'bg-green-400 border-green-500 shadow-inner' : 'border-gray-400'}`}></p>
							<p className='mx-4 text-sm font-medium tracking-wide text-gray-700'>CASH ON DELIVERY</p>
						</div>
					</div>

					<div className="w-full text-end mt-8">
						<button type='submit' className="inline-flex items-center justify-center rounded-lg bg-black px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-sm
	   	transition-all duration-150 hover:bg-gray-900 hover:shadow-md
	   	focus:outline-none focus:ring-2 focus:ring-black/10 focus:ring-offset-1">
							PLACE ORDER
						</button>
					</div>
				</div>

			</div>


		</form>
	)
}

export default PlaceOrder

