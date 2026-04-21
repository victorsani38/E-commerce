

import { useMutation, useQueries, useQueryClient } from '@tanstack/react-query'
import { loginUser } from '../api/api'
import toast from 'react-hot-toast'


const useLogin = () => {
 const queryClient = useQueryClient()

 const {mutate, isPending, error} = useMutation({
    mutationFn: loginUser,
    
    onSuccess: () => {
    queryClient.invalidateQueries({queryKey:["authUser"]})
    },

    onError: (error) => {
    const message = error?.response.data?.message || error.message || "error occured"
    toast.error(message)
    }
 })
  return {mutate, isPending}
}

export default useLogin
