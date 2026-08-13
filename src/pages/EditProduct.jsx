import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { getOneProduct, updateProduct } from "../services/ProductService"
import ProductForm from "../components/ProductForm"

const EditProduct = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [initialData, setInitialData] = useState(null)

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        const res = await getOneProduct(id)
        setInitialData(res.data)
      } catch (err) {
        navigate("/products")
      }
    }
    fetchPlayer()
  }, [id, navigate])

  const handleEdit = async (productData) => {
    try {
      await updateProduct(id, productData)
      toast.success("Player updated successfully!")
      navigate("/products")
    } catch (err) {
      toast.error("Error updating player")
    }
  }

  if (!initialData) return null

  return <ProductForm initialData={initialData} onSubmit={handleEdit} title="Edit Player" buttonText="Update Player" />
}

export default EditProduct