import { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:7000"; // hubi port backend

function Dashboard() {
  const [activeView, setActiveView] = useState(""); // "form" ama "table"
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    desc: "",
    quantity: "",
    img: null,
    status: "Available",
    id: null,
    oldImg: null, // sawirka hore haddii Edit
  });
  const [previewImg, setPreviewImg] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/read/products`);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      setAlert({ show: true, type: "error", message: "Failed to fetch products" });
    }
  };

  // Fetch single product by ID
  const fetchProductById = async (id) => {
    try {
      const res = await axios.get(`${BASE_URL}/read/product/${id}`);
      return res.data;
    } catch (err) {
      console.error(err);
      setAlert({ show: true, type: "error", message: "Failed to fetch product" });
      return null;
    }
  };

  // Click Product icon
  const handleProductClick = () => {
    fetchProducts();
    setActiveView("table");
  };

  // Form input change
  const handleChange = (e) => {
    if (e.target.name === "img") {
      const file = e.target.files[0];
      setFormData({ ...formData, img: file });
      if (file) {
        const reader = new FileReader();
        reader.onload = () => setPreviewImg(reader.result);
        reader.readAsDataURL(file);
      } else {
        setPreviewImg(formData.oldImg ? `${BASE_URL}/allImage/${formData.oldImg}` : null);
      }
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  // Submit form (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("price", formData.price);
    data.append("desc", formData.desc);
    data.append("quantity", formData.quantity);
    data.append("status", formData.status);
    if (formData.img) data.append("img", formData.img);

    try {
      if (formData.id) {
        await axios.put(`${BASE_URL}/update/product/${formData.id}`, data);
        setAlert({ show: true, type: "success", message: "Product updated successfully" });
      } else {
        await axios.post(`${BASE_URL}/create/product`, data);
        setAlert({ show: true, type: "success", message: "Product added successfully" });
      }
      fetchProducts();
      setFormData({
        name: "",
        price: "",
        desc: "",
        quantity: "",
        img: null,
        status: "Available",
        id: null,
        oldImg: null,
      });
      setPreviewImg(null);
      setActiveView("table");
    } catch (err) {
      console.error(err);
      setAlert({ show: true, type: "error", message: "Failed to submit product" });
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/delete/product/${id}`);
      fetchProducts();
      setAlert({ show: true, type: "success", message: "Product deleted successfully" });
    } catch (err) {
      console.error(err);
      setAlert({ show: true, type: "error", message: "Failed to delete product" });
    }
  };

  // Edit product
  const handleEdit = async (id) => {
    const product = await fetchProductById(id);
    if (!product) return;
    setFormData({
      name: product.name,
      price: product.price,
      desc: product.desc,
      quantity: product.quantity,
      img: null,
      status: product.status,
      id: product._id,
      oldImg: product.prImage || null,
    });
    setPreviewImg(product.prImage ? `${BASE_URL}/allImage/${product.prImage}` : null);
    setActiveView("form");
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-72 bg-yellow-500 h-screen fixed top-0 left-0 p-4 shadow-lg">
        <div>
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
        <div
          className="flex items-center gap-3 cursor-pointer hover:bg-yellow-600 p-2 rounded-lg"
          onClick={handleProductClick}
        >
          <i className="fa-solid fa-book"></i>
          <span>Products</span>
        </div>
        <div
          className="flex items-center gap-3 cursor-pointer hover:bg-yellow-600 p-2 rounded-lg"
          onClick={() => setActiveView("form")}
        >
          <i className="fa-solid fa-plus"></i>
          <span>Add Product</span>
          
        </div>
        </div>
        <div
          className="flex items-center gap-3 cursor-pointer hover:bg-yellow-600 p-2 rounded-lg"
          
        >
          <i className="fa-solid "></i>
          <span>Add Product</span>
          
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-72 flex-1 p-6">
        {/* Alert */}
        {alert.show && (
          <div
            className={`mb-4 p-4 rounded ${
              alert.type === "success" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
            }`}
          >
            {alert.message}
            <button
              className="ml-4 font-bold"
              onClick={() => setAlert({ show: false, type: "", message: "" })}
            >
              X
            </button>
          </div>
        )}

        {/* Form */}
        {activeView === "form" && (
          <div className="bg-gray-100 p-6 rounded-lg shadow-md max-w-2xl mx-auto mb-6">
            <h2 className="text-2xl font-bold mb-6">{formData.id ? "Edit Product" : "Add Product"}</h2>
            <form className="grid grid-cols-2 gap-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                className="p-2 border rounded w-full"
                required
              />
              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="p-2 border rounded w-full"
                required
              />
              <input
                type="text"
                name="desc"
                placeholder="Description"
                value={formData.desc}
                onChange={handleChange}
                className="p-2 border rounded w-full"
                required
              />
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="p-2 border rounded w-full"
                required
              />
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="p-2 border rounded w-full"
              >
                <option value="Available">Available</option>
                <option value="Out of stock">Out of stock</option>
              </select>
              <input
                type="file"
                name="img"
                accept="image/*"
                onChange={handleChange}
                className="p-2 border rounded w-full"
              />

              {/* Image Preview */}
              {previewImg && (
                <div className="col-span-2 text-center">
                  <img
                    src={previewImg}
                    alt="Preview"
                    className="h-32 w-32 object-cover mx-auto mt-2 rounded border"
                  />
                </div>
              )}

              <div className="col-span-2">
                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold p-2 rounded"
                >
                  {formData.id ? "Update Product" : "Send Product"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        {activeView === "table" && products.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border px-4 py-2">Image</th>
                  <th className="border px-4 py-2">Name</th>
                  <th className="border px-4 py-2">Price</th>
                  <th className="border px-4 py-2">Quantity</th>
                  <th className="border px-4 py-2">Status</th>
                  <th className="border px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id} className="text-center border">
                    <td className="border px-4 py-2">
                      {p.prImage && (
                        <img
                          src={`${BASE_URL}/allImage/${p.prImage}`}
                          alt={p.name}
                          className="h-16 w-16 object-cover mx-auto"
                        />
                      )}
                    </td>
                    <td className="border px-4 py-2">{p.name}</td>
                    <td className="border px-4 py-2">{p.price}</td>
                    <td className="border px-4 py-2">{p.quantity}</td>
                    <td className="border px-4 py-2">{p.status}</td>
                    <td className="border px-4 py-2 flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(p._id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white p-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-red-500 hover:bg-red-600 text-white p-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
