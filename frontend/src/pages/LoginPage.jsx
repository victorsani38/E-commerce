import React, { useState } from 'react'
import { Lock, LogIn, Mail, User, UserPlus, ArrowRight, Loader} from 'lucide-react'
import {motion} from "framer-motion"
import { Link } from 'react-router-dom'
import useLogin from '../hooks/useLogin'

const LoginPage = () => {
const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:"",
})

const {mutate, isPending} = useLogin()

const handleSubmit = (e) => {
    e.preventDefault()
    mutate(formData) 
}

  return (
    <div className='flex flex-col justify-center sm:px-6 lg:px-8'>
        <motion.div className='sm:mx-auto sm:w-full sm:mx-w-md'
        initial={{opacity:0, y:-20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.8}}
        >
            <h2 className='mt-6 text-center text-3xl font-extrabold text-emerald-400'> Login into your account</h2>
        </motion.div>
        <motion.div className='mt-8 sm:mx-auto sm:w-full sm:max-w-md'
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.8, delay:0.2}}
        >
        <div className='bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10'>
            <form onSubmit={handleSubmit} className='space-y-6' >
                  <div>
                    <label htmlFor="name" className='block font-medium text-sm text-gray-300'>
                        Email
                    </label>
                    <div className='mt-1 rounded-md relative shadow-sm'>
                        <div className='absolute inset-y-0 pl-3 left-0  flex items-center pointer-events-none'>
                          <Mail className='h-5 w-5 text-gray-400 aria-hidden:true'/>
                        </div>
                        <input
                        id='email' 
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email:e.target.value})}
                        className='block w-full px-3 py-2 pl-10 border bg-gray-600 rounded-md shadow-sm
                        placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm'
                        placeholder='@gmail.com'
                        />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="name" className='block font-medium text-sm text-gray-300'>
                        Password
                    </label>
                    <div className='mt-1 rounded-md relative shadow-sm'>
                        <div className='absolute inset-y-0 pl-3 left-0  flex items-center pointer-events-none'>
                          <User className='h-5 w-5 text-gray-400 aria-hidden:true'/>
                        </div>
                        <input
                        id='name' 
                        type="password"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password:e.target.value})}
                        className='block w-full px-3 py-2 pl-10 border bg-gray-600 rounded-md shadow-sm
                        placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm'
                        placeholder='*******'
                        />
                    </div>
                  </div>
                  <button
                  type="submit"
                  disabled={isPending}
                  className="w-full flex justify-center items-center gap-2 py-2 px-4 
                  border border-transparent rounded-md shadow-sm text-sm font-medium 
                  text-white bg-emerald-600 hover:bg-emerald-700 mt-4
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500
                  disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                  >
                    {isPending ? (
                        <Loader className='mr-2 h-5 w-5 animate-spin aria-hidden:true'/>
                    ):(
                    <>
                    <LogIn/>
                    Login
                    </>
                    
                    )}
                  </button>
            </form>
            <p className='mt-8 text-center text-sm text-gray-400'>
                Don't have an Account?{" "}
                <Link to={"/sign-up"} className='font-medium text-emerald-400 hover:text-emerald-300'>
                 Sign up hear <ArrowRight className='inline h-4 w-4'/>
                </Link>
            </p>
        </div>
        </motion.div>
    </div>
  )
}

export default LoginPage
