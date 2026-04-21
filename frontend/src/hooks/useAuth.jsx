import { useQuery } from "@tanstack/react-query"
import { getAuth } from "../api/api"


const useAuth = () => {
    const authUser = useQuery({
        queryFn:getAuth,
        queryKey:["authUser"]
    })

    return {isLoading:authUser.isLoading, authUser:authUser.data?.user}
}

export default useAuth