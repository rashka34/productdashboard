import { useState, useEffect } from "react";
import axios from "axios";

function HomePage() {
  const [read, setRead] = useState([]);
  const [cart, setCart] = useState([]);

  // Handle GET products
  const handleReadData = () => {
    axios
      .get("http://localhost:7000/read/products")
      .then((res) => setRead(res.data))
      .catch((err) => {
        console.error(err);
        alert("Failed to fetch products");
      });
  };

  useEffect(() => {
    handleReadData();
  }, []);

  // Add to Cart
  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert(`${product.name} added to cart`);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Navbar */}
      <nav className="w-full bg-white shadow">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          <div className="text-2xl font-bold text-yellow-500">BookHaven</div>
          <ul className="flex gap-8 text-gray-700 font-medium">
            <li className="cursor-pointer hover:text-yellow-500">Home</li>
            <li className="cursor-pointer hover:text-yellow-500">Categories</li>
            <li className="cursor-pointer hover:text-yellow-500">Best Sellers</li>
            <li className="cursor-pointer hover:text-yellow-500">Contact</li>
          </ul>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer hover:text-yellow-500">
              <i className="fa-solid fa-user"></i>
              <span>Login</span>
            </div>
            <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-yellow-600">
              Manage Customer
            </button>
            <button className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-yellow-600 relative">
              <i className="fa-solid fa-shopping-cart"></i>
              Cart
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-500 text-white text-xs font-bold rounded-full px-2">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="container mx-auto px-6 py-16 flex items-center justify-center gap-20">
        <div className="max-w-lg space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            Discover Your <span className="text-yellow-500">Next</span> Favorite{" "}
            <span className="text-blue-500">Book</span>
          </h1>
          <p className="text-gray-600">
            Explore thousands of titles across genres. Dive into stories,
            knowledge, and inspiration.
          </p>
          <div className="flex gap-4">
            <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg shadow hover:bg-yellow-600">
              Shop Now
            </button>
            <button className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-gray-300">
              Browse Categories
            </button>
          </div>
        </div>
        <div>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNJBulp5HBDdEGrNwIe59lqw_LtPvAVPQCrw&s"
            alt="Book Reader"
            className="w-[350px] rounded-[50%]"
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {read.map((item) => (
          <div key={item._id} className="bg-white shadow rounded-lg p-4 flex flex-col items-center">
            <img
              src={`http://localhost:7000/allImage/${item.prImage}`}
              alt={item.name}
              className="h-48 w-full object-cover rounded-lg mb-4"
            />
            <h2 className="font-bold text-lg mb-2">{item.name}</h2>
            <p className="text-gray-600 mb-1">Status: {item.status}</p>
            <p className="text-yellow-500 font-semibold mb-2">${item.price}</p>
            <button
              onClick={() => handleAddToCart(item)}
              className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
            >
              <i className="fa-solid fa-shopping-cart"></i>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
