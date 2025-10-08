import { useState, useEffect } from "react";
import { FaRegClock, FaCheckCircle, FaTimesCircle, FaTruck, FaPhone, FaStar, FaRegStar } from "react-icons/fa";
import { useUserStore } from "../../store/useUserStore";
import { toast } from "react-toastify";

const MyOrders = () => {
  const [selectedFilter, setSelectedFilter] = useState("active");
  const { orders, getUserOrders, isLoading } = useUserStore();

  useEffect(() => {
    getUserOrders();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const filteredOrders = orders?.filter((order) => {
    switch (selectedFilter) {
      case "active":
        return order.status === "accepted" && order.endDate === today;
      case "upcoming":
        return (order.status === "pending" || order.status === "ongoing") && order.endDate > today;
      case "completed":
        return (order.status === "completed" || order.status === "accepted") && order.endDate < today;
      case "canceled":
        return order.status === "canceled" || order.status === "rejected";
      default:
        return true;
    }
  }) || [];

  const filters = [
    { key: "active", label: "Active Rentals", icon: <FaTruck /> },
    { key: "upcoming", label: "Upcoming Orders", icon: <FaRegClock /> },
    { key: "completed", label: "Completed Rentals", icon: <FaCheckCircle /> },
    { key: "canceled", label: "Canceled Rentals", icon: <FaTimesCircle /> },
  ];

  return (
    <div className="w-full max-w-md sm:max-w-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto p-4 md:p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">My Orders</h2>

      <div className="overflow-x-auto">
        <div className="flex flex-nowrap gap-2 md:gap-4 mb-4 border-b pb-2 w-full">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key)}
              className={`flex items-center space-x-2 px-3 md:px-4 py-1 md:py-2 text-xs sm:text-sm rounded-lg transition-all ${
                selectedFilter === filter.key ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              {filter.icon} <span>{filter.label}</span>
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <p className="text-center text-gray-500 text-sm sm:text-base">Loading orders...</p>
      ) : filteredOrders.length > 0 ? (
        <div className="space-y-3 sm:space-y-4">
          {filteredOrders.map((order) => (
            <div key={order._id} className="flex flex-col sm:flex-row items-center p-3 sm:p-4 bg-gray-50 rounded-lg shadow-sm">
              <img
                src={order.listing?.images?.[0] || "/placeholder.jpg"}
                alt={order.listing?.title || "Rental Item"}
                className="w-16 sm:w-20 h-16 sm:h-20 rounded-md mb-2 sm:mb-0 sm:mr-4"
              />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-sm sm:text-base md:text-lg font-semibold">{order.listing?.title || "Unknown Item"}</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Rental: {order.startDate} to {order.endDate}
                </p>
                <p className="text-xs sm:text-sm text-gray-600">
                  Renter: {order.renter?.fullName || "Unknown"} | Lender: {order.lender?.fullName || "Unknown"}
                </p>
                <p
                  className={`text-xs sm:text-sm font-medium ${
                    order.status === "accepted" ? "text-green-600" :
                    order.status === "ongoing" ? "text-yellow-500" :
                    order.status === "completed" ? "text-blue-600" : "text-red-500"
                  }`}
                >
                  {order.status}
                </p>
              </div>
              <div className="text-center sm:text-right mt-2 sm:mt-0">
                {order.rating ? (
                  <div className="flex justify-center sm:justify-start text-yellow-500 text-xs sm:text-sm">
                    {[...Array(5)].map((_, i) => (i < order.rating ? <FaStar key={i} /> : <FaRegStar key={i} />))}
                  </div>
                ) : order.status === "completed" ? (
                  <button className="text-xs sm:text-sm text-blue-500">Leave a Review</button>
                ) : null}
                <button className="mt-2 flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-700 bg-gray-200 px-2 sm:px-3 py-1 rounded-md">
                  <FaPhone /> <span>Support</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 text-sm sm:text-base">No orders found for this category.</p>
      )}
    </div>
  );
};

export default MyOrders;
