import axios from 'axios';
import React from 'react';
import { useState } from 'react';


function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e) => {
        e.preventDefault();
        try {
            const response = axios.post('http://localhost:4000/', {email, password});
            console.log(response);
            
            
        } catch (error) {
            console.log(error);
            
        }
        
    }
    return (
        <>
            <div className="flex flex-col bg-gradient-to-b from-teal-500 from-50% to-gray-100 to-50% h-screen justify-center items-center space-y-6">
                <h1 className='font-cairo text-3xl text-white'>Employee Management System</h1>
                <div className="border shadow p-6 w-80 bg-white">
                    <h2 className="text-2xl font-bold mb-4">Login</h2>
                    <form action="" onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="email" className='block text-gray-700'>Email</label>
                            <input type="email" className='w-full px-3 py-2 border' placeholder='Enter Email' onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className='block text-gray-700'>Password</label>
                            <input type="password" className='w-full px-3 py-2 border' placeholder='Enter Password' onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <div className="mb-4 flex justify-between items-center">
                            <label htmlFor="">
                                <input type="checkbox" className='form-checkbox' />
                                <span className='ml-2 text-gray-700'>Remember me</span>
                            </label>
                            <a href="#" className='text-teal-600'>Forget password</a>
                        </div>
                        <button type='submit' className='w-full bg-teal-600 text-white py-2'>Login</button>
                    </form>
                </div>

            </div>
        </>
    )
}


export default Login;