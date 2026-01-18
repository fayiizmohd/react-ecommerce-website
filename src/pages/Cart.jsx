import { useSelector, useDispatch } from "react-redux"
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  loadUserCart
} from "../features/cart/cartSlice"
import { Link } from "react-router-dom"
import { getLocalData } from "../utils/localStorage"
import "../style/Cart.css"
import { getUserCart } from "../utils/cartStorage"
import { useEffect, useState } from "react"

const Cart = () => {
  // const [cart, setCart] = useState([])
  const dispatch = useDispatch()
   const user = getLocalData("currentUser")
  //  useEffect(() => {
  //    setCart(getUserCart(user.id))
  //  }, [user.id])
   const cart = useSelector(state => state.cart.cartItems)
console.log(cart);
useEffect(() => {
  if (user) {
    dispatch(loadUserCart(user.id));
  }
}, [dispatch, user]);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    // <div className="container mt-4">
    //   <h2>Your Cart</h2>

    //   {cart.length === 0 && <p>Cart is empty</p>}

    //   {cart.map(item => (
    //     <div key={item.id} className="card p-3 mb-2">
    //       <h5>{item.name}</h5>
    //       <p>₹{item.price}</p>

    //       <div>
    //         <button
    //           className="btn btn-secondary btn-sm"
    //           onClick={() => dispatch(decreaseQty(item.id))}
    //         >-</button>

    //         <span className="mx-2">{item.quantity}</span>

    //         <button
    //           className="btn btn-secondary btn-sm"
    //           onClick={() => dispatch(increaseQty(item.id))}
    //         >+</button>
    //       </div>

    //       <button
    //         className="btn btn-danger btn-sm mt-2"
    //         onClick={() => dispatch(removeFromCart(item.id))}
    //       >
    //         Remove
    //       </button>
    //     </div>
    //   ))}

    //   <h4>Total: ₹{total}</h4>

    //   {cart.length > 0 && (
    //     <Link to="/checkout" className="btn btn-primary">
    //       Proceed to Checkout
    //     </Link>
    //   )}
    // </div>

    <div className="cart-container">
      <h2 className="mb-4">Your Cart</h2>

      <div className="row">
        {/* CART ITEMS */}
        <div className="col-lg-8">
          {cart.length === 0 && <p>Cart is empty</p>}
          {cart.map((item) => (
            <div className="cart-item-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h5>{item.name}</h5>
                <p className="price">₹{item.price}</p>

                <div className="qty-control">
                  <button onClick={() => dispatch(decreaseQty({userId: user.id, productId: item.id}))}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(increaseQty({userId: user.id, productId: item.id}))}>+</button>
                </div>
              </div>

              {/* REMOVE BUTTON */}
              <button
                className="remove-btn"
                onClick={() => dispatch(removeFromCart({
    userId: user.id,
    productId: item.id,
  }))}
                title="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="col-lg-4">
          <div className="cart-summary">
            <h4>Summary</h4>
            <hr />
            <p>
              Items <span>{cart.length}</span>
            </p>
            <p className="total">
              Total <span>₹{total}</span>
            </p>

            <button className="btn btn-success w-100 mt-3" onClick={() => window.location.href = "/checkout"}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
