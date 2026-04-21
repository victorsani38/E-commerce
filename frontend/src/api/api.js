import Api from "./axios"

export const getAuth = async() => {
    try{
    const res = await Api.get("/auth/me")
    return res.data
    }
    catch(error){
    return null
    }
}

export const signUpUser = async(FormData) => {
    const res = await Api.post("/auth/signup", FormData)
    return res.data
}

export const loginUser = async(FormData) => {
    const res = await Api.post("/auth/login", FormData) 
    return res.data  
}

export const logoutUser = async() => {
    const res = await Api.post("/auth/logout") 
    return res.data  
}

export const createProduct = async(newProduct) => {
    const res = await Api.post("/products/create-product", newProduct)
    return res.data
}