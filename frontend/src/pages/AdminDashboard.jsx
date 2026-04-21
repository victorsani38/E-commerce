import { motion} from 'framer-motion'
import { BarChart, PlusCircle, ShoppingBasket } from 'lucide-react'
import React, { useState } from 'react'
import CreateProductForm from '../components/CreateProductForm'
import ProductForm from '../components/ProductForm'
import AnalysisForm from '../components/AnalysisForm'
const tabs = [
    {id:"create", label:"Create product", icon:PlusCircle},
    {id:"products", label:"Products", icon:ShoppingBasket},
    {id:"analytics", label:"Analytics", icon:BarChart}
]
const AdminDashboard = () => {
 const [activeTab, setActiveTab] = useState("create")

  return (
    <div className='min-h-screen bg-gray-900 text-white overflow-hidden relative'>
        <div className='relative z-10 mx-auto container px-4 py-16'>
        <motion.h1
        className='text-4xl font-bold text-center mb-8 text-emerald-400'
        initial={{opacity:0, y:-20}}
        animate={{opacity:1, y:2}}
        transition={{duration:0.8}}
        >
        Admin Dashboard
        </motion.h1>
        <div className='flex justify-center mb-8'>
            {tabs.map((tab) => (
                <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 mx-2 rounded-md transition-colors duration-200
                ${activeTab === tab.id
                  ? "bg-emerald-600 text-white"
                  :"bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
                >
                <tab.icon className='mr-2 h-5 w-5'/>
                {tab.label}
                </button>
            ))}
        </div>
        {activeTab === "create"&& <CreateProductForm/>}
        {activeTab === "products"&& <ProductForm/>}
        {activeTab === "analytics"&& <AnalysisForm/>}

        </div>
      
    </div>
  )
}

export default AdminDashboard
