

import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { signUpUser } from '../api/api'
import toast from 'react-hot-toast'

const useSignUp = () => {
const queryClient = useQueryClient()
const {mutate, isPending, error} = useMutation({
    mutationFn:signUpUser,
    
    onSuccess: () => {
    queryClient.invalidateQueries({queryKey:["authUser"]})
    toast.success("new user created successfully!!!")
    },

    onError: (error) => {
    const message = error?.response.data?.message || error.message || "Error occurred"
    toast.error(message)
    }

})
  return {mutate, isPending, error}
    
}

export default useSignUp
