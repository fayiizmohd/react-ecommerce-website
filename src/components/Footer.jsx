import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-4">
        <div className="row">

          {/* BRAND */}
          <div className="col-12 col-md-4 mb-3">
            <h5>E-Shop</h5>
            <p className="small">
              A simple React e-commerce application with authentication,
              role-based access and cart functionality.
            </p>
          </div>

          {/* LINKS */}
          <div className="col-6 col-md-4 mb-3">
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link className="text-light text-decoration-none" to="/">Home</Link></li>
              <li><Link className="text-light text-decoration-none" to="/register">Register</Link></li>
              <li><Link className="text-light text-decoration-none" to="/login">Login</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-6 col-md-4 mb-3">
            <h6>Contact</h6>
            <p className="small mb-1">📧 officialfayizck098@mail.com</p>
            <p className="small mb-1">📞 +91 70342 68157</p>
            <p className="small">📍 India</p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center small">
          © 2026 E-Shop. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
