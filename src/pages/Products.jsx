import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { toast } from "react-toastify"
import { getAllProducts, deleteProduct } from "../services/ProductService"
import Card from "../components/Card"
import DeleteModal from "../components/DeleteModal"

const Products = () => {
  const [products, setProducts] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const navigate = useNavigate()

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts()
      setProducts(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleDelete = async () => {
    try {
      await deleteProduct(selectedId)
      toast.success("Player deleted successfully")
      fetchProducts()
    } catch (err) {
      toast.error("Failed to delete player")
    }
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-center text-primary m-0">Squad Overview</h1>
        <Link to="/products/add" className="btn btn-success">Add Player</Link>
      </div>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mt-2">
        {products.map((pro) => (
          <div className="col" key={pro.id}>
            <Card product={pro}>
              <img src={pro.image || "https://placehold.co/600x400?text=No+Image"} className="card-img-top object-fit-cover" alt="..." style={{ height: "250px", objectPosition: "top" }} />
              <div className="d-flex justify-content-center align-items-center w-100 mt-2">
                <span className="badge bg-secondary w-100 py-2 fs-6">{pro.position}</span>
              </div>
              <div className="d-flex gap-1 mt-3 w-100">
                <button onClick={() => navigate(`/products/${pro.id}`)} className="btn btn-primary btn-sm flex-grow-1">
                  View
                </button>
                <button onClick={() => navigate(`/products/edit/${pro.id}`)} className="btn btn-warning btn-sm flex-grow-1 text-dark">
                  Edit
                </button>
                <button 
                  className="btn btn-danger btn-sm flex-grow-1" 
                  data-bs-toggle="modal" 
                  data-bs-target="#deleteModal"
                  onClick={() => setSelectedId(pro.id)}
                >
                  Delete
                </button>
              </div>
            </Card>
          </div>
        ))}
      </div>
      <DeleteModal deleteAction={handleDelete} />
    </div>
  )
}

export default Products