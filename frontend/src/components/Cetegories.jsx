import React, { useState } from "react";
import { motion } from "framer-motion";

function Categories() {
  const [selectedOptions, setSelectedOptions] = useState({
    cars: [],
    bikes: [],
    houses: [],
    gadgets: [],
  });

  const categories = [
    {
      id: "cars",
      title: "Cars",
      options: ["Audi", "BMW", "Mercedes", "Suzuki"],
      image: "car2.jpg", // Replace with actual image
    },
    {
      id: "bikes",
      title: "Bikes",
      options: ["Yamaha", "Harley Davidson", "Suzuki", "Hero"],
      image: "bike.png",
    },
    {
      id: "houses",
      title: "Houses",
      options: ["Apartment", "2 BHK", "3 BHK", "Villa"],
      image: "house-removebg-preview.png",
    },
    {
      id: "gadgets",
      title: "Electronic Gadgets",
      options: ["Mobile Phones", "Laptops", "Tablets", "Cameras"],
      image: "cam.png",
    },
  ];

  const handleOptionChange = (category, value) => {
    setSelectedOptions((prev) => {
      const currentSelections = prev[category];
      if (currentSelections.includes(value)) {
        return { ...prev, [category]: currentSelections.filter((item) => item !== value) };
      } else {
        return { ...prev, [category]: [...currentSelections, value] };
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-50 py-12 px-4 sm:px-6 md:px-16">
      {/* Section Title */}
      <motion.h1
        className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mb-8 sm:mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Browse by Category
      </motion.h1>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((category) => (
          <motion.div
            key={category.id}
            className="flex flex-col bg-white p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Image with Pulsating Animation */}
            <motion.div
              className="flex items-center justify-center h-28 sm:h-40"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <img
                src={category.image}
                alt={category.title}
                className="object-contain h-full"
              />
            </motion.div>

            {/* Title */}
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mt-4 sm:mt-6 text-center">
              {category.title}
            </h2>

            {/* Checkbox Options */}
            <div className="mt-2 sm:mt-4 space-y-2 sm:space-y-3">
              {category.options.map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-2 sm:gap-3 cursor-pointer text-gray-700 hover:text-gray-900 transition-colors duration-200"
                >
                  <input
                    type="checkbox"
                    value={option}
                    checked={selectedOptions[category.id].includes(option)}
                    onChange={() => handleOptionChange(category.id, option)}
                    className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                  />
                  <span className="text-xs sm:text-sm">{option}</span>
                </label>
              ))}
            </div>

            {/* Button */}
            <div className="mt-4 sm:mt-6">
              <motion.button
                className="w-full py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View All →
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Categories;