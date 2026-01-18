import { useParams, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { updateProduct } from "../features/products/productSlice"

const EditProduct = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const product = useSelector(state =>
    state.products.find(p => p.id === id)
  )

  if (!product) {
    return <p className="text-center mt-5">Product not found</p>
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const updatedProduct = {
      id,
      name: e.target.name.value,
      price: Number(e.target.price.value),
      description: e.target.description.value,
      image: e.target.image.value
    }

    dispatch(updateProduct(updatedProduct))
    navigate("/dashboard")
  }

  return (
    <div className="container mt-5">
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          defaultValue={product.name}
          className="form-control mb-2"
          required
        />

        <input
          name="price"
          type="number"
          defaultValue={product.price}
          className="form-control mb-2"
          required
        />

        <input
          name="image"
          defaultValue={product.image}
          className="form-control mb-2"
        />

        <textarea
          name="description"
          defaultValue={product.description}
          className="form-control mb-3"
        />

        <button className="btn btn-warning w-100">
          Update Product
        </button>
      </form>
    </div>
  )
}

export default EditProduct
