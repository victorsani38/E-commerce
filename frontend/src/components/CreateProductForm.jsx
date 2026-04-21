import React, { useState } from 'react'
import { motion} from 'framer-motion'
import { Loader, PlusCircle, Upload } from 'lucide-react'
import useCreateProduct from '../hooks/useCreateProduct'


const categories = ["jeans", "glasses", "t-shirts", "bags", "shoes", "suits", "jackets"]
const CreateProductForm = () => {

    const [newProduct, setNewProduct] = useState({
        name:"",
        description:"",
        price:"", 
        category:"",
        image:""
    })

    

    const {mutate, isPending} = useCreateProduct()

    const handleSubmit = (e) => {
        e.preventDefault()
        mutate(newProduct)
    }

    const handlechange = (e) => {
     const file = e.target.files[0]
     if(file){
        const reader = new FileReader

        reader.onloadend = () => {
            setNewProduct({...newProduct, image:reader.result})
        }
        reader.readAsDataURL(file)
     }
    }

  return (
    <motion.div
        className='bg-gray-800 shadow-lg rounded-lg p-8 max-w-xl mx-auto mb-8 text-emerald-400'
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.8}}
        >
        <h2 className='text-2xl font-semibold mb-6 text-emerald-300'>Create a new Product</h2>
        <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
                <label htmlFor="name" className='block font-semibold text-sm text-gray-300'>
                Product name
            </label>
            <input 
            type="text"
            id='name'
            name='name'
            value={newProduct.name}
            onChange={(e)=>{setNewProduct({...newProduct, name:e.target.value})}}
            className='mt-1 w-full border block bg-gray-700 border-gray-600 rounded-md 
            shadow-sm focus:outline-none py-2 px-3 text-white focus:ring-2
            focus:ring-emerald-500 focus:border-emerald-500'
            required
            />
            </div>
            <div>
            <label htmlFor="name" className='block font-semibold text-sm text-gray-300'>
                Description
            </label>
            <textarea 
            type="text"
            id='description'
            name='description'
            value={newProduct.description}
            onChange={(e)=>{setNewProduct({...newProduct, description:e.target.value})}}
            className='mt-1 w-full border block bg-gray-700 border-gray-600 rounded-md 
            shadow-sm focus:outline-none py-2 px-3 text-white focus:ring-2
            focus:ring-emerald-500 focus:border-emerald-500'
            required
            />
            </div>
            <div>
            <label htmlFor="name" className='block font-semibold text-sm text-gray-300'>
            Price
            </label>
            <input 
            type="number"
            id='price'
            name='price'
            value={newProduct.price}
            step="0.01"
            onChange={(e)=>{setNewProduct({...newProduct, price:e.target.value})}}
            className='mt-1 w-full border block bg-gray-700 border-gray-600 rounded-md 
            shadow-sm focus:outline-none py-2 px-3 text-white focus:ring-2
            focus:ring-emerald-500 focus:border-emerald-500'
            required
            />
            </div>
            <div>
            <label htmlFor="name" className='block font-semibold text-sm text-gray-300'>
            Category
            </label>
            <select
            type="number"
            id='price'
            name='price'
            value={newProduct.category}
            step="0.01"
            onChange={(e)=>{setNewProduct({...newProduct, category:e.target.value})}}
            className='mt-1 w-full border block bg-gray-700 border-gray-600 rounded-md 
            shadow-sm focus:outline-none py-2 px-3 text-white focus:ring-2
            focus:ring-emerald-500 focus:border-emerald-500'
            required
            >
            <option value="">Select category</option>
            {categories.map((category) => (
                <option key={category} value={category}>
                {category}</option>
            ))}
            </select> 
            </div>
            <div className='mt-1 flex item-center'>
            <input type="file" id='image' className='sr-only accept:"image/*' onChange={handlechange}/>
            <label 
            htmlFor="image"
            className='cursor-pointer bg-gray-700 py-2 px-3 border border-gray-600 rounded-md 
            shadow-sm text-sm leading-4 font-medium text-gray-300 hover:bg-gray-600 focus:outline-none
            focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500'
            >
            <Upload className='h-5 w-5 inline-block mr-2'/>
            Upload image
            </label>
            {newProduct.image && <span className='ml-3 text-sm text-gray-400'>{newProduct.image}</span>}
            </div>
            <button
            type='submit'
            className='w-fit flex justify-center py-2 px-4 border border-transparent rounded-md
            shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50'
            >
            {isPending ? (
             <>
              <Loader className='mr-2 h-5 w-5 animate-spin'/>
             </>
            ) : (
             <>
             <PlusCircle className='mr-2 h-5 w-5'/>
             Create Product
             </>
            )}
            </button>
        </form>
    </motion.div>
  )
}

export default CreateProductForm
