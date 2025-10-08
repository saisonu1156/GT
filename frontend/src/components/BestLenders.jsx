import { useEffect, useState } from "react";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const BestLenders = () => {
  const [lenders, setLenders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLenders([
        {
          _id: 1,
          fullName: "John Doe",
          profilepic: "https://randomuser.me/api/portraits/men/32.jpg",
          location: "New York, USA",
          rating: 4.8,
        },
        {
          _id: 2,
          fullName: "Emily Smith",
          profilepic: "https://randomuser.me/api/portraits/women/44.jpg",
          location: "Los Angeles, USA",
          rating: 4.9,
        },
        {
          _id: 3,
          fullName: "Michael Brown",
          profilepic: "https://randomuser.me/api/portraits/men/50.jpg",
          location: "San Francisco, USA",
          rating: 4.7,
        },
        {
          _id: 4,
          fullName: "Sophia Wilson",
          profilepic: "https://randomuser.me/api/portraits/women/36.jpg",
          location: "Miami, USA",
          rating: 4.6,
        },
      ]);
      setLoading(false);
    }, 2000); // Simulating API call delay
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-50 flex flex-col items-center justify-center py-8 px-4">
      {/* Header */}
      <motion.h2
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-8 sm:mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Best Lenders Nearby 💎
      </motion.h2>

      {/* Lender Cards */}
      {loading ? (
        <div className="w-full max-w-7xl grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="animate-pulse bg-gray-100 rounded-2xl sm:rounded-3xl h-64 sm:h-80 shadow-lg"
            ></div>
          ))}
        </div>
      ) : (
        <div className="w-full max-w-7xl">
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {lenders.map((lender) => (
              <motion.div
                key={lender._id}
                className="relative bg-white rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl p-6 sm:p-8 flex flex-col items-center text-center border border-gray-100 hover:border-indigo-100 transition-all duration-300 hover:shadow-2xl"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Top Rated Badge */}
                <div className="absolute top-0 right-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-xs px-3 py-1 rounded-bl-2xl sm:rounded-bl-3xl rounded-tr-2xl sm:rounded-tr-3xl font-semibold text-white">
                  🌟 Top Rated
                </div>

                {/* Profile Picture */}
                <motion.img
                  src={lender.profilepic}
                  alt={lender.fullName}
                  className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full mb-4 sm:mb-6 border-4 border-indigo-100 shadow-md sm:shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />

                {/* Lender Name */}
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  {lender.fullName}
                </h3>

                {/* Location */}
                <p className="text-sm text-gray-600 flex items-center">
                  <MapPin className="size-4 sm:size-5 text-indigo-500 mr-2" />
                  {lender.location}
                </p>

                {/* Rating */}
                <motion.div
                  className="text-yellow-500 flex items-center font-bold text-lg sm:text-xl md:text-2xl mt-3 sm:mt-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Star className="size-5 sm:size-6 text-yellow-400 mr-2" />
                  {lender.rating}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      {/* View All Button at Bottom */}
      <motion.button
        className="mt-8 sm:mt-12 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-full flex items-center space-x-2 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <span>View All Lenders</span>
        <ArrowRight className="size-5" />
      </motion.button>
    </div>
  );
};

export default BestLenders;