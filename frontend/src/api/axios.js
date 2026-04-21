import axios from "axios";


    const BaseURI = import.meta.env.MODE === "development"? "http://localhost:3000/api":"/api"
    const Api = axios.create({
         baseURL:BaseURI,
         withCredentials:true
    })

export default Api 