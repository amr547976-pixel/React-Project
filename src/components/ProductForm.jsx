import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { productSchema } from "../validations/ProductSchema"
import { useEffect } from "react"

const ProductForm = ({ initialData, onSubmit, title, buttonText }) => {
  const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({
    resolver: yupResolver(productSchema),
    mode: "onTouched",
    defaultValues: initialData || { number: "", name: "", age: "", nationality: "", position: "", image: "" }
  })

  useEffect(() => {
    if (initialData) {
      reset(initialData)
    }
  }, [initialData, reset])

  const submitForm = (data) => {
    onSubmit(data)
  }

  return (
    <div className="container py-5">
      <h1 className="text-center text-primary mb-4">{title}</h1>
      <form onSubmit={handleSubmit(submitForm)} className="mx-auto shadow p-4 bg-light rounded" style={{ maxWidth: "500px" }}>
        <div className="row mb-3">
          <div className="col-3">
            <label className="form-label fw-bold">Number</label>
            <input type="number" className={`form-control ${errors.number ? 'is-invalid' : ''}`} {...register("number")} />
            {errors.number && <span className="text-danger small">{errors.number.message}</span>}
          </div>
          <div className="col-9">
            <label className="form-label fw-bold">Player Name</label>
            <input type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`} {...register("name")} />
            {errors.name && <span className="text-danger small">{errors.name.message}</span>}
          </div>
        </div>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label fw-bold">Age</label>
            <input type="number" className={`form-control ${errors.age ? 'is-invalid' : ''}`} {...register("age")} />
            {errors.age && <span className="text-danger small">{errors.age.message}</span>}
          </div>
          <div className="col">
            <label className="form-label fw-bold">Nationality</label>
            <input type="text" className={`form-control ${errors.nationality ? 'is-invalid' : ''}`} {...register("nationality")} />
            {errors.nationality && <span className="text-danger small">{errors.nationality.message}</span>}
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Position</label>
          <input type="text" className={`form-control ${errors.position ? 'is-invalid' : ''}`} {...register("position")} />
          {errors.position && <span className="text-danger small">{errors.position.message}</span>}
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Image URL</label>
          <input type="text" className={`form-control ${errors.image ? 'is-invalid' : ''}`} {...register("image")} />
          {errors.image && <span className="text-danger small">{errors.image.message}</span>}
        </div>
        <button type="submit" className="btn btn-primary w-100 mt-2" disabled={!isValid}>{buttonText}</button>
      </form>
    </div>
  )
}

export default ProductForm