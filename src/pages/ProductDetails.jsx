import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getOneProduct } from "../services/ProductService"
import Card from "../components/Card"

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        const res = await getOneProduct(id)
        setProduct(res.data)
      } catch (err) {
        console.log(err)
      }
    }
    fetchPlayer()
  }, [id])

  return (
    <div className="container py-5">
      {product && (
        <>
          <h2 className="text-center text-primary mb-4">{product.name}</h2>
          <div className="mx-auto" style={{ width: "fit-content", maxWidth: "500px" }}>
            <Card product={product}>
              <img src={product.image || "https://placehold.co/600x400?text=No+Image"} className="card-img-top object-fit-contain" alt="..." style={{ height: "300px", width: "100%", objectPosition: "center" }} />
              <div className="w-100 mt-3 mb-3 text-start ps-3">
                <p className="m-0 fw-bold fs-5 text-dark mb-2">Shirt Number: <span className="text-primary">{product.number}</span></p>
                <p className="m-0 fw-bold text-secondary">Position: {product.position}</p>
                <p className="m-0 fw-bold text-secondary">Nationality: {product.nationality}</p>
                <h5 className="m-0 mt-2 text-success">Age: {product.age} Years</h5>
              </div>
              <button onClick={() => navigate(`/products`)} className="btn btn-primary w-100">
                Back to Squad
              </button>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

export default ProductDetails