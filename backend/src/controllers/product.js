import { JSONCookie } from "cookie-parser";
import { redis } from "../../lib/redis.js";
import Product from "../models/product.model.js"
import cloudinary from "../../lib/cloudinary.js";


export const getAllProducts = async(req, res) => { 
    try{
    const products = await Product.find({})
    res.json({message:"products",products})
    }
    catch(error){
    console.log("failed to get products", error.message);
    
    return res.status(500).json({success:false, message:"internal server error"})
    }
}

export const getFeaturedProducts = async(req, res) => {
    try{
    let featuredProducts = await redis.get("featured_product")
    if(featuredProducts){
    return res.json(jason.parse(featuredProducts))
    }  
    featuredProducts = await Product.find({isFeatured:true}).lean()
    if(!featuredProducts){
    return res.status(404).jason({success:false, message:"no featured products"})
    }

    await redis.set("featured_products", JSON.stringify(featuredProducts))
    res.jason(featuredProducts)
    }
    catch(error){
    console.log("unable to get featured products")
     return res.status(500).jason({success:false, message:"server error"})
    }
}

export const addProduct = async(req, res) => {
    try{
    const {name, description, price, image, category} = req.body

    let cloudinaryResponse = null
    if(image){
    cloudinaryResponse = await cloudinary.uploader.upload(image, {folder:"product"})
    }

    const product = await Product.create({
        name,
        description,
        price,
        image:cloudinaryResponse?.secure_url ? cloudinaryResponse.secure_url:"",
        category
    })
    res.status(201).json(product)
    }
    catch(error){
    console.log("unable to create product", error.message)
    return res.status(500).json({success:false, message:"server error"})
    }
}

export const deleteProduct = async(req, res) => {
    try{
    const product = await Product.findById(req.params.id)
    if(!product){
    return res.status(404).json({success:false, message:"product not found"})
    }
    if(product.image){
    const productId = product.image.split("/").pop().split(".")[0]
    try{
    await cloudinary.uploader.destroy(`products/${productId}`)
    console.log("product deleted")
    }catch(error){
    console.log("error deleting product from cloudinary", error)
    }
    }
    await product.findByIdAndDelete(req.params.id)
    res.json("product deleted")
    }catch(error){
    console.log("unable to delete product")
    return res.status(500).jason({success:false, message:"server error"})
    }
}

export const getRecommendedProduct = async(req, res) => {
  try{
  const products = await Product.aggregate([
    {
        $sample:{size:3}
    },
    {
        $project:{
            _id:1,
            name:1,
            description:1,
            price:1,
            image:1
        }
    }
  ])
  res.jason(products)
  }catch(error){
  console.log("unable to get recommended products")
  return res.status(500).jason({success:false, message:"server error"})
  }
}

export const getByCategory = async(req, res) => {
    const {category} = req.params
    try{
    const products = await Product.findById({category})
    res.jason(products)
    }
    catch(error){
    console.log("unable to get recommended products", error.message)
    return res.status(500).jason({success:false, message:"server error"})
    }
}

export const updateFeaturedProduct = async(req, res) => {
    try{
    const product = await Product.findById(req.params.id)
    if(product){
     product.isFeatured = !product.isFeatured
     const updatedProduct = await product.save()
     updatedFeaturedProductCache()
     res.jason(updatedProduct)
    }

    }
    catch(error){
    console.log("unable to toggle featured product products", error.message)
    return res.status(500).jason({success:false, message:"server error"})
    }
}

    async function updatedFeaturedProductCache (){
    try{
    const featuredProducts = await Product.find({isFeatured:true}).lean()
    await redis.set("featured_product", JSON.stringify(featuredProducts))
    }
    catch(error){ 
    console.log("error updating cache")
    }
}
