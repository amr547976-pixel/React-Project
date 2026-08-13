import axios from 'axios'

const API_LINK = "http://localhost:3000/products"

export const getAllProducts = async () => await axios.get(API_LINK)

export const getOneProduct = async (id) => await axios.get(`${API_LINK}/${id}`)

export const addProduct = async (product) => await axios.post(API_LINK, product)

export const updateProduct = async (id, product) => await axios.patch(`${API_LINK}/${id}`, product)

export const deleteProduct = async (id) => await axios.delete(`${API_LINK}/${id}`)