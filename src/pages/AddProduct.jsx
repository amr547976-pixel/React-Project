import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { addProduct } from "../services/ProductService"
import ProductForm from "../components/ProductForm"

const AddProduct = () => {
  const navigate = useNavigate()

  const handleAdd = async (productData) => {
    try {
      await addProduct(productData)
      toast.success("Player added successfully!")
      navigate("/products")
    } catch (err) {
      toast.error("Error adding player")
    }
  }

  return <ProductForm onSubmit={handleAdd} title="Add New Player" buttonText="Add Player" />
}

export default AddProduct