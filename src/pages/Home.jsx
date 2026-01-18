import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

function Home() {
  const products = useSelector(state => state.products)

  // take first 4 products as featured
  const featuredProducts = products.slice(0, 4)

  return (
    <>
      {/* ===== CAROUSEL ===== */}
      <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000"  data-bs-pause="hover">
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="https://images.pexels.com/photos/5082577/pexels-photo-5082577.jpeg"
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
              alt="Slide 1"
            />
            <div className="carousel-caption d-none d-md-block">
              <h3>Welcome to E-Shop</h3>
              <p>Your one-stop online store</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
              alt="Slide 2"
            />
            <div className="carousel-caption d-none d-md-block">
              <h3>Best Deals</h3>
              <p>Quality products at affordable prices</p>
            </div>
          </div>

        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* ===== FEATURED PRODUCTS ===== */}
      <div className="container mt-5">
        <h3 className="text-center mb-4">⭐ Featured Products</h3>

        <div className="row">
          {featuredProducts.map(product => (
            <div key={product.id} className="col-12 col-sm-6 col-md-3 mb-4">
              <div className="card h-100 shadow-sm">
                {/* <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  style={{ height: "180px", objectFit: "cover" }}
                /> */}
                <img
                  src={product.image}
                  className="img-fluid mx-auto d-block mt-3"
                  alt={product.name}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6>{product.name}</h6>
                  <p className="text-success">₹{product.price}</p>
                  <Link to={`/product/${product.id}`} className="btn btn-outline-primary btn-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== USER REVIEWS ===== */}
      <div className="bg-light py-5 mt-5">
        <div className="container">
          <h3 className="text-center mb-4">💬 What Our Customers Say</h3>

          <div className="row">
            <ReviewCard
              name="Amit"
              review="Great quality products and fast delivery!"
            />
            <ReviewCard
              name="Sara"
              review="User-friendly website and affordable prices."
            />
            <ReviewCard
              name="Rahul"
              review="Excellent customer support. Highly recommended!"
            />
          </div>
        </div>
      </div>
    </>
  )
}

function ReviewCard({ name, review }) {
  return (
    <div className="col-12 col-md-4 mb-3">
      <div className="card h-100 shadow-sm text-center p-3">
        <h6>{name}</h6>
        <p className="text-muted">"{review}"</p>
        <div className="text-warning">★★★★★</div>
      </div>
    </div>
  )
}

export default Home
