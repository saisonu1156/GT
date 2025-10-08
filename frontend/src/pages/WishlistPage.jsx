import React, { useState } from "react";
import { FaShoppingCart, FaTrash, FaHeartBroken } from "react-icons/fa";

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: "PETER ENGLAND Slim Fit Men Grey Trousers",
      category: "Clothing",
      pricePerDay: 200,
      image: "https://cdn.yahoobaba.net/product-grid/demo311/images/img-1.jpg",
      available: false,
    },
    {
      id: 2,
      name: "Allen Solly Analog Watch - For Women",
      category: "Accessories",
      pricePerDay: 500,
      image: "https://cdn.yahoobaba.net/product-grid/demo311/images/img-2.jpg",
      available: true,
    },
    {
      id: 3,
      name: "BIBA Women Ethnic Dress Red, Gold Dress",
      category: "Clothing",
      pricePerDay: 450,
      image: "https://cdn.yahoobaba.net/product-grid/demo311/images/img-3.jpg",
      available: true,
    },
  ]);

  const moveToCart = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <div className="p-4 min-h-screen bg-gray-100 flex flex-col items-center">
      <h1 className="text-3xl font-extrabold text-red-300 mb-6 relative inline-block">
        Your Wishlist
        <span className="absolute left-0 bottom-0 w-full h-1 bg-red-200 shadow-lg rounded-md"></span>
      </h1>

      {wishlist.length > 0 ? (
        <>
          <div className="flex justify-between w-full max-w-7xl mb-4">
            <p className="text-gray-600">
              You have {wishlist.length} items in your wishlist
            </p>
            <button
              onClick={clearWishlist}
              className="bg-red-300 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              Clear Wishlist
            </button>
          </div>

          {/* Single row layout for all screen sizes (SM, MD, LG) */}
          <div className="grid grid-cols-1 gap-5 w-full max-w-7xl">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="relative bg-white p-4 rounded-lg shadow-md hover:shadow-2xl transition flex flex-row items-center justify-between"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="text-md font-semibold">{item.name}</h2>
                  <p className="text-sm text-gray-500">{item.category}</p>
                  <p className="text-md font-bold text-gray-800">
                    ₹{item.pricePerDay} / Day
                  </p>
                  <p
                    className={`text-sm mt-1 ${
                      item.available ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {item.available ? "Available" : "Not Available"}
                  </p>
                </div>
                <div className="flex gap-2">
                  {/* Compact buttons for all screen sizes */}
                  <button
                    onClick={() => moveToCart(item.id)}
                    className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-700"
                  >
                    <FaShoppingCart />
                  </button>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="p-2 bg-red-500 text-white rounded-md hover:bg-red-700"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center mt-12">
          <FaHeartBroken className="text-gray-400 text-6xl mx-auto mb-4" />
          <p className="text-lg text-gray-600">
            Your wishlist is empty. Start adding items you love!
          </p>
          <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Browse Items
          </button>
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
