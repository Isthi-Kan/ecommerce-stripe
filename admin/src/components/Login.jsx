import axios from 'axios';
import { useState } from 'react';
import { backend_url } from '../App';
import { toast } from 'react-toastify';

const Login = ({ setToken }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const response = await axios.post(backend_url + '/api/user/admin', { email, password })
            if (response.data.success) {
                setToken(response.data.token);
            }
                else {  
                    toast.error(response.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);

        }
    }

    return (
        <div className='flex min-h-screen w-full items-center justify-center bg-gray-50 px-4'>
            <div className='w-full max-w-md rounded-xl bg-white p-8 shadow-sm ring-1 ring-gray-200'>
                <h1 className='mb-1 text-2xl font-semibold tracking-tight text-gray-900'>Admin Panel</h1>
                <p className='mb-6 text-sm text-gray-500'>Sign in to continue</p>
                <form onSubmit={onSubmitHandler}>
                    <div className='mb-4'>
                        <p className='mb-2 text-sm font-medium text-gray-700'>Email Address</p>
                        <input onChange={(e) => setEmail(e.target.value)} value={email} className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200' type='email' placeholder='your@gmail.com' required />
                    </div>

                    <div className='mb-6'>
                        <p className='mb-2 text-sm font-medium text-gray-700'>Password</p>
                        <input onChange={(e) => setPassword(e.target.value)} value={password} className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-200' type='password' placeholder='Enter your password' required />
                    </div>
                    <button type='submit' className='inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 active:bg-gray-900'>Login</button>


                </form>
            </div>
        </div>
    )
}

export default Login