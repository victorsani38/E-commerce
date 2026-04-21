
import React from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { Lock, LogIn, LogOut, ShoppingCart, UserPlus } from 'lucide-react'
import useLogout from '../hooks/useLogout'

const NavBar = () => {
const {authUser:user} =  useAuth()

const {mutate} = useLogout()

  return (
    <header className='fixed top-0 left-0 w-full bg-gray-900 bg-opacity-90 backdrop-blur-md
      shadow-lg z-40 transition-all duration-300 border-b border-emerald-800'>
       <div className='container mx-auto px-4 py-3'>
        <div className='flex flex-wrap justify-between items-center'>
            <Link to="/" className='text-2xl font-bold space-x-2 items-center text-emerald-400 flex'>
         E-Commerce
        </Link>
        <nav className='flex flex-wrap items-center gap-4'>
        <Link to={"/"} className='text-gray-300 hover:bg-emerald-400 transition duration-300 ease-in-out'>Home</Link>
        {user && (
            <Link to={"/cart"} 
            className='relative group text-gray-300 hover:bg-emerald-400 transition duration-300 ease-in-out '>
            <ShoppingCart className='inline-block mr-1 group-hover:text-emerald-400 size={20}'/>
            <span className='hidden sm:inline'>Cart</span>
            <span className='absolute -top-2 left-2 bg-emerald-500 text-white rounded-full
            px-2 py-0.5 text-xs group-hover:bg-emerald-400 transition duration-300 ease-in-out
            '>
            3
            </span>
            </Link>
        )}
        {user?.role === "admin" &&(
            <Link className='bg-emerald-700 hover:bg-emerald-600 text-white px-3 py-1
            rounded-md transition font-medium duration-300 ease-in-out flex items-center'
            to={"/admin-dashboard"}>
            <Lock className='inline-block mr-1 size={18}'/>
            <span className='hidden sm:inline'>Dashboard</span>
            </Link>
        )}
        {user ? (
            <button className='bg-gray-700 hover:bg-gray-600 text-white py-2 px-4
            rounded-md flex items-center duration-300 transition ease-in-out
            ' onClick={mutate}>
            <LogOut size={18}/>
            <span className='hidden sm:inline ml-2'>Log out</span>
            </button>
        ):(
            <>
            <Link to={"/sign-up"} className='bg-gray-700 hover:bg-gray-600 text-white py-2 px-4
            rounded-md flex items-center duration-300 transition ease-in-out'>
            <UserPlus className='mr-2 size={18}'/>
            SignUp 
            </Link>
            <Link to={"/login"} className='bg-gray-700 hover:bg-gray-600 text-white py-2 px-4
            rounded-md flex items-center duration-300 transition ease-in-out'>
            <LogIn className='mr-2 size={18}'/>
            Login 
            </Link>
            </>
        )}
        </nav>
        </div>
       </div>
    </header>
  )
}

export default NavBar
