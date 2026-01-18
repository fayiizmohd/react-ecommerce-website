// import { useDispatch } from "react-redux"
// import { addProduct } from "../features/products/productSlice"
// import { useNavigate } from "react-router-dom"

// const AddProduct = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()

//   const handleSubmit = (e) => {
//     e.preventDefault()

//     const product = {
//       name: e.target.name.value,
//       price: Number(e.target.price.value),
//       description: e.target.description.value,
//       image: e.target.image.value
//     }

//     dispatch(addProduct(product))
//     navigate("/dashboard")
//   }

//   return (
//     <div className="container mt-5">
//       <h2>Add Product</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           name="name"
//           className="form-control mb-2"
//           placeholder="Product Name"
//           required
//         />

//         <input
//           name="price"
//           type="number"
//           className="form-control mb-2"
//           placeholder="Price"
//           required
//         />

//         <input
//           name="image"
//           className="form-control mb-2"
//           placeholder="Image URL"
//         />

//         <textarea
//           name="description"
//           className="form-control mb-3"
//           placeholder="Description"
//         />

//         <button className="btn btn-success w-100">
//           Add Product
//         </button>
//       </form>
//     </div>
//   )
// }

// export default AddProduct
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getLocalData, setLocalData } from "../utils/localStorage";

function AddProduct() {
  const navigate = useNavigate();
  const user = getLocalData("currentUser");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(""); // base64 image
  const [description, setDescription] = useState("");

  // Admin protection
  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  // Convert image file to Base64
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); // Base64 string
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price || !image) {
      alert("All fields are required");
      return;
    }

    const products = getLocalData("products") || [];

    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      image, // base64 stored
      description,
    };

    products.push(newProduct);
    setLocalData("products", products);

    alert("Product added successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">➕ Add Product</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "500px" }}>
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price (₹)</label>
          <input
            type="number"
            className="form-control"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        {/* IMAGE UPLOAD */}
        <div className="mb-3">
          <label className="form-label">Upload Image</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImageUpload}
            required
          />
        </div>

        {/* IMAGE PREVIEW */}
        {image && (
          <div className="mb-3">
            <img
              src={image}
              alt="Preview"
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                border: "1px solid #ddd",
                padding: "10px",
              }}
            />
          </div>
        )}

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-success">
          Add Product
        </button>

        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate("/dashboard")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
