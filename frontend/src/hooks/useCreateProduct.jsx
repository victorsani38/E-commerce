import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { createProduct } from '../api/api'
import toast from 'react-hot-toast'

const useCreateProduct = () => {
  const queryClient = useQueryClient()

  const {mutate, isPending, error} = useMutation({
    mutationFn: createProduct,

    onSuccess: () => {
    queryClient.invalidateQueries({queryKey:["authUser"]})
    },

    onError: (error) => {
    const  message = error?.response.data.message || error.message || "something went wrong"
    toast.error(message)
    }
  })
  return {mutate, isPending, error}
}

export default useCreateProduct
