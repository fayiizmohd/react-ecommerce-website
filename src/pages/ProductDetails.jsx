import { useParams, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { addToCart } from "../features/cart/cartSlice"
import { deleteProduct } from "../features/products/productSlice"
import { useEffect, useState } from "react"


function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const products = useSelector(state => state.products)
  const user = useSelector(state => state.auth.user)
  console.log(products);
  console.log(id);
const [product, setProduct] = useState(null);

  // Find product by id
  useEffect(() => {
    const foundProduct = products.find(
      (p) => p.id === Number(id)
    );
    setProduct(foundProduct);
  }, [id, products]);
  

  if (!product) {
    return <h4 className="text-center mt-5">Product not found</h4>
  }

  return (
    <div className="container mt-4">
      <div className="row">
        
        {/* IMAGE */}
        <div className="col-12 col-md-6 text-center">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded"
            style={{ maxHeight: "350px", objectFit: "cover" }}
          />
        </div>

        {/* DETAILS */}
        <div className="col-12 col-md-6 mt-3 mt-md-0">
          <h2>{product.name}</h2>
          <h4 className="text-success">₹{product.price}</h4>
          <p className="text-muted mt-3">
            {product.description}
          </p>

          {/* ACTIONS */}
          <div className="d-grid gap-2 col-md-6">
            {user.role === "admin" ? (
              <>
                <button
                  className="btn btn-outline-primary"
                  onClick={() => navigate(`/edit-product/${product.id}`)}
                >
                  Edit Product
                </button>

                <button
                  className="btn btn-outline-danger"
                  onClick={() => {
                    dispatch(deleteProduct(product.id))
                    navigate("/")
                  }}
                >
                  Delete Product
                </button>
              </>
            ) : (
              <button
                className="btn btn-warning"
                onClick={() => dispatch(addToCart(product))}
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

export default ProductDetails
