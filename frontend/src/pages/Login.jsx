import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [currentState, setCurrentState] = useState('Login');
  const {token, setToken, navigate, backend_url} = useContext(ShopContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!backend_url) {
        toast.error('Backend URL is not configured');
        return;
      }

      if (currentState === 'Sign Up') {
        if (!name || !email || !password) {
          toast.error('Please fill all the fields');
          return;
        }

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!emailOk) {
          toast.error('Invalid email');
          return;
        }

        if (password.length < 8) {
          toast.error('Password must be at least 8 characters long');
          return;
        }

        const response = await axios.post(backend_url + '/api/user/register', { name, email, password });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
        }else{
          toast.error(response.data.message);
        }
        
      }
        else {
          if (!email || !password) {
            toast.error('Please fill all the fields');
            return;
          }

          const response = await axios.post(backend_url + '/api/user/login', { email, password });
          if (response.data.success) {
            setToken(response.data.token);
            localStorage.setItem('token', response.data.token);
          }else {
            toast.error(response.data.message); 
          }

        }
    } catch (error) {
      console.log(error);
      const message = error?.response?.data?.message || error.message;
      toast.error(message);
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);


  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col items-center w-[90%] sm:max-w-md mx-auto mt-24 mb-16 gap-4 text-gray-800 bg-white border border-gray-100 rounded-2xl shadow-sm px-6 py-8">
      <div className="inline-flex items-center gap-3 mb-4 mt-2">
        <p className="prata-regular text-3xl tracking-wide text-gray-900">{currentState}</p>
        <hr className="w-14 border-t-2 border-gray-200" />
      </div>
      {currentState === 'Login' ? '' : <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder="Name" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 text-sm" />}
      <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder="Email" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 text-sm" />
      <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder="Password" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400 text-sm" />
      <div className='w-full flex items-center justify-between text-xs sm:text-sm mt-[-4px] text-gray-500'>
        <p className='cursor-pointer hover:text-gray-800 transition-colors duration-150'>Forgot your password?</p>
        {
          currentState === 'Login' ?
          <p className='cursor-pointer font-medium text-gray-700 hover:text-gray-900 transition-colors duration-150' onClick={() => setCurrentState('Sign Up')}>Create an account</p>
          :
          <p className='cursor-pointer font-medium text-gray-700 hover:text-gray-900 transition-colors duration-150' onClick={() => setCurrentState('Login')}>Login Here</p>
        }
      </div>
      <button type="submit" className="w-full bg-gray-900 text-white py-2.5 rounded-lg hover:bg-black transition-colors duration-200 mt-5 text-sm font-medium shadow-sm">{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>

    </form>
  )
}

export default Login