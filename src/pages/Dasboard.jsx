

import { useSelector, useDispatch } from "react-redux"
import { deleteProduct } from "../features/products/productSlice"
import { addToCart } from "../features/cart/cartSlice"
import { Link } from "react-router-dom"
import { getUserCart,setUserCart } from "../utils/cartStorage";

function Dashboard() {

  // const user = getLocalData("currentUser");

  
  const products = useSelector(state => state.products)
  const user = useSelector(state => state.auth.user)
  console.log(user);
  
  const search = useSelector(state => state.search)
  const dispatch = useDispatch()
  console.log(products);
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )
  console.log(filteredProducts);
  
  // const cart = getUserCart(user.id);

  // const exists = cart.find(item => item.id === product.id);

  // if (exists) {
  //   exists.qty += 1;
  // } else {
  //   cart.push({ ...product, qty: 1 });
  // }

  // setUserCart(user.id, cart);

  return (
    <div className="container-fluid mt-4">
      <h3 className="text-center mb-4">
        Welcome {user.name} 👋

      </h3>
      {user.role === "admin" && (
        <div className="text-end mb-3">
          <Link to="/add-product" className="btn btn-success">
            ➕ Add Product
          </Link>
        </div>
      )}

      <div className="row">
        {filteredProducts.length === 0 && (
          <p className="text-center">No products available</p>
        )}

        {filteredProducts.map(product => (
          <div
            key={product.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
          >
            <div className="card h-100 shadow-sm">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  className="img-fluid mx-auto d-block mt-3"
                  alt={product.name}
                  style={{ height: "180px", objectFit: "cover" }}
                />
              </Link>

              <div className="card-body d-flex flex-column">
                <h6 className="card-title">{product.name}</h6>
                <p className="text-muted">₹{product.price}</p>

                <div className="mt-auto d-grid gap-2">
                  {user.role === "admin" ? (
                    <>
                      <Link
                        to={`/edit-product/${product.id}`}
                        className="btn btn-outline-primary btn-sm"
                      >
                        Edit
                      </Link>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => dispatch(deleteProduct(product.id))}
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => dispatch(addToCart({ userId: user.id, product }))}
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard

