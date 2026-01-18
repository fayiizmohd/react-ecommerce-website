import { Link, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { logout } from "../features/auth/authSlice"
import { setSearch } from "../features/search/searchSlice"

const Navbar = () => {
  const user = useSelector(state => state.auth.user)
  console.log(user);
  const search = useSelector(state => state.search)

  const cart = useSelector(state => state.cart)
  console.log("cart",cart.cartItems.length);
  
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm mb-4 ">
      <div className="container-fluid">

        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          ShopEase
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <form className="d-flex mx-auto my-2 my-lg-0" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => dispatch(setSearch(e.target.value))}
            />
          </form>
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            {user && (<>
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">
                  Products
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/orders">
                  Orders
                </Link>
              </li>
              </>
            )}


          </ul>

          {/* Right Side */}
          <ul className="navbar-nav">
            {!user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}

            {user && (
              <>
                {/* CART ONLY FOR USER */}
                {user?.role !== "admin" && (
                  <li className="nav-item me-4 mt-1">
                    <Link className="nav-link position-relative" to="/cart">
                      🛒
                      {cart.cartItems.length > 0 && (
                        <sup
                          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                          style={{ fontSize: "0.7rem" }}
                        >
                          {cart.cartItems.length}
                        </sup>
                      )}
                    </Link>
                  </li>
                )}


                {/* <li className="nav-item text-white me-3">
                  {user.name}
                </li> */}

                <li className="nav-item me-4 mt-1" style={{ cursor: "pointer" }} >
                  <a className="nav-link " onClick={handleLogout}>
                    Logout
                  </a>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
