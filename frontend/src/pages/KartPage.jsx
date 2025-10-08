import React, { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaArrowUp } from "react-icons/fa";

const KartPage = () => {
  const [rentalDetails, setRentalDetails] = useState({});
  const [startDates, setStartDates] = useState({});
  const cartRef = useRef(null);

  const cartItems = [
    {
      id: 1,
      name: "PETER ENGLAND Slim Fit Men Grey Trousers",
      category: "Bike",
      stockStatus: "Out Of Stock",
      rating: 4.5,
      pricePerDay: 200,
      pricePerWeek: 1200,
      pricePerMonth: 4500,
      image: "https://cdn.yahoobaba.net/product-grid/demo311/images/img-1.jpg",
    },
    {
      id: 2,
      name: "Allen Solly Analog Watch - For Women",
      category: "Car",
      stockStatus: "Only 3 left in stock",
      rating: 4.0,
      pricePerDay: 500,
      pricePerWeek: 3000,
      pricePerMonth: 10000,
      image: "https://cdn.yahoobaba.net/product-grid/demo311/images/img-2.jpg",
    },
    {
      id: 3,
      name: "Sony Camera Lens",
      category: "Camera",
      stockStatus: "In Stock",
      rating: 4.8,
      pricePerDay: 800,
      pricePerWeek: 5000,
      pricePerMonth: 18000,
      image: "https://cdn.yahoobaba.net/product-grid/demo311/images/img-3.jpg",
    },
    {
      id: 4,
      name: "Electric Drill Machine",
      category: "Tools",
      stockStatus: "Only 2 left",
      rating: 4.2,
      pricePerDay: 250,
      pricePerWeek: 1400,
      pricePerMonth: 5000,
      image: "https://cdn.yahoobaba.net/product-grid/demo311/images/img-4.jpg",
    },
  ];

  const handleDurationChange = (id, duration) => {
    setRentalDetails((prev) => ({ ...prev, [id]: duration }));
  };

  const handleDateChange = (id, date) => {
    setStartDates((prev) => ({ ...prev, [id]: date }));
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const duration = rentalDetails[item.id] || "day";
      const price =
        duration === "day"
          ? item.pricePerDay
          : duration === "week"
          ? item.pricePerWeek
          : item.pricePerMonth;
      return total + price;
    }, 0);
  };

  const scrollToFirstItem = () => {
    if (cartRef.current) {
      cartRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6 bg-gray-50 min-h-screen">
      {/* Cart Items Section with Scroll */}
      <div className="flex-1 max-h-[500px] overflow-y-auto pr-4 relative" ref={cartRef}>
        <h1 className="text-xl font-bold mb-6 text-red-600">Your Rental Cart</h1>

        {cartItems.map((item, index) => (
          <div
            key={item.id}
            className="relative border border-gray-300 p-4 mb-4 rounded-lg flex flex-col sm:flex-row items-center sm:items-start gap-4 shadow-md bg-white transition duration-300 hover:shadow-lg"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-lg border border-gray-200"
            />

            <div className="flex-1 w-full">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-600">Category: {item.category}</p>
              <p
                className={`text-sm font-medium ${
                  item.stockStatus === "Out Of Stock" ? "text-red-500" : "text-green-600"
                }`}
              >
                {item.stockStatus}
              </p>

              <div className="mt-3">
                <label className="text-sm font-medium">Rental Duration:</label>
                <select
                  className="ml-2 p-1 border rounded-lg text-gray-700"
                  onChange={(e) => handleDurationChange(item.id, e.target.value)}
                  value={rentalDetails[item.id] || "day"}
                >
                  <option value="day">Per Day (₹{item.pricePerDay})</option>
                  <option value="week">Per Week (₹{item.pricePerWeek})</option>
                  <option value="month">Per Month (₹{item.pricePerMonth})</option>
                </select>
              </div>

              <div className="mt-3">
                <label className="text-sm font-medium">Select Start Date:</label>
                <DatePicker
                  selected={startDates[item.id] || null}
                  onChange={(date) => handleDateChange(item.id, date)}
                  className="ml-2 p-1 border rounded-lg text-gray-700"
                  minDate={new Date()}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Pick Your Date Here"
                />
              </div>
            </div>

            {/* Scroll to First Item Button in the Last Item */}
            {index === cartItems.length - 1 && cartItems.length > 1 && (
              <button
                onClick={scrollToFirstItem}
                className="absolute bottom-3 right-3 bg-red-400 text-white p-3 rounded-full shadow-lg hover:bg-red-300 transition"
              >
                <FaArrowUp size={20} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Price Details Section */}
      <div className="lg:w-1/3 border border-gray-300 rounded-lg p-6 bg-white shadow-md self-start">
        <h2 className="text-xl font-bold mb-4 text-red-300">PRICE DETAILS</h2>
        <div className="flex justify-between text-md mb-3">
          <span>Price ({cartItems.length} items)</span>
          <span>₹{calculateTotal()}</span>
        </div>
        <div className="flex justify-between text-md mb-3">
          <span>Discount</span>
          <span className="text-green-600">- ₹500</span>
        </div>
        <div className="flex justify-between text-md mb-3">
          <span>Coupons Applied</span>
          <span className="text-green-600">- ₹200</span>
        </div>
        <div className="flex justify-between text-md mb-3">
          <span>Delivery Charges</span>
          <span className="text-green-600">Free</span>
        </div>
        <hr className="my-4" />
        <div className="flex justify-between text-lg font-semibold mb-3">
          <span>Total Amount</span>
          <span>₹{calculateTotal() - 700}</span>
        </div>
        <p className="text-green-600 text-md">You will save ₹700 on this order</p>
        <button className="w-full bg-green-300 text-black py-3 rounded-lg mt-6 text-lg font-semibold hover:bg-green-600 transition">
          PLACE ORDER
        </button>
      </div>
    </div>
  );
};

export default KartPage;
