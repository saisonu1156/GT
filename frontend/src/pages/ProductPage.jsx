import { useState } from "react";
import { FaThumbsUp, FaThumbsDown, FaChevronDown } from "react-icons/fa";
import { toast } from "react-toastify"; // For toast notifications
import { useUserStore } from "../store/useUserStore"; // Import your user store
import Products from "../components/Products";
import SimilarProducts from "../components/SimilarProducts";

export default function RentalPage() {
  const [rentalDuration, setRentalDuration] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("Bike");
  const [selectedLocation, setSelectedLocation] = useState("Downtown");
  const [rentalDate, setRentalDate] = useState("");
  const [rentalTime, setRentalTime] = useState("");
  const [rentalEndTime, setRentalEndTime] = useState("");
  const [activeTab, setActiveTab] = useState("Description");
  const [pricePerHour, setPricePerHour] = useState(100); // Price per hour for the product
  const [bookingStatus, setBookingStatus] = useState(""); // State to track booking status

  const { createOrder } = useUserStore(); // Get the createOrder function from the store

  // Calculate total price based on rental duration
  const calculateTotalPrice = () => {
    const startTime = new Date(`1970-01-01T${rentalTime}:00`);
    const endTime = new Date(`1970-01-01T${rentalEndTime}:00`);
    const durationInHours = (endTime - startTime) / (1000 * 60 * 60); // Convert milliseconds to hours
    return (durationInHours * pricePerHour).toFixed(2); // Calculate total price
  };

  const handleBooking = async () => {
    if (!rentalDate || !rentalTime || !rentalEndTime) {
      alert("Please select rental date and time.");
      return;
    }
  
    // Prepare the order data
    const orderData = {
      rentalDate,
      rentalTime,
      rentalEndTime,
      location: selectedLocation,
      duration: rentalDuration,
      listingId: "123456", // Replace with actual listing ID
      totalPrice: calculateTotalPrice(), // Include total price in the order
    };
  
    console.log("Order Data:", orderData); // Log the payload
  
    try {
      // Call the createOrder function from the store
      await createOrder(orderData);
      setBookingStatus("Booking successful!"); // Update booking status
      toast.success("Order placed successfully"); // Show success toast
    } catch (error) {
      setBookingStatus("Failed to book. Please try again."); // Update booking status on error
      toast.error("Failed to place order"); // Show error toast
    }
  };

  // State for reviews
  const initialReviews = [
    {
      id: 1,
      rating: "4★ Worth the money",
      comment: "The sound quality is excellent, but sometimes the call pickup is tricky.",
      likes: 12,
      dislikes: 2,
      isDropdownOpen: false,
      likedByUser: false,
      dislikedByUser: false,
    },
    {
      id: 2,
      rating: "5★ Super!",
      comment: "Great product at this price. Sound quality and battery backup are impressive.",
      likes: 25,
      dislikes: 1,
      isDropdownOpen: false,
      likedByUser: false,
      dislikedByUser: false,
    },
  ];

  const [reviews, setReviews] = useState(initialReviews);

  // Function to handle like clicks
  const handleLike = (id) => {
    setReviews((prevReviews) =>
      prevReviews.map((review) => {
        if (review.id === id) {
          if (review.dislikedByUser) {
            return {
              ...review,
              dislikes: review.dislikes - 1,
              dislikedByUser: false,
              likes: review.likes + 1,
              likedByUser: true,
            };
          }
          if (!review.likedByUser) {
            return {
              ...review,
              likes: review.likes + 1,
              likedByUser: true,
            };
          }
          return {
            ...review,
            likes: review.likes - 1,
            likedByUser: false,
          };
        }
        return review;
      })
    );
  };

  // Function to handle dislike clicks
  const handleDislike = (id) => {
    setReviews((prevReviews) =>
      prevReviews.map((review) => {
        if (review.id === id) {
          if (review.likedByUser) {
            return {
              ...review,
              likes: review.likes - 1,
              likedByUser: false,
              dislikes: review.dislikes + 1,
              dislikedByUser: true,
            };
          }
          if (!review.dislikedByUser) {
            return {
              ...review,
              dislikes: review.dislikes + 1,
              dislikedByUser: true,
            };
          }
          return {
            ...review,
            dislikes: review.dislikes - 1,
            dislikedByUser: false,
          };
        }
        return review;
      })
    );
  };

  // Function to toggle dropdown
  const toggleDropdown = (id) => {
    setReviews((prevReviews) =>
      prevReviews.map((review) =>
        review.id === id ? { ...review, isDropdownOpen: !review.isDropdownOpen } : review
      )
    );
  };

  return (
    <div className="w-11/12 mt-2 mx-auto bg-white p-5 rounded-lg shadow-md">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-4">
        <a href="#" className="text-gray-700">Home</a> / <a href="#">Rentals</a> /
        <span className="text-black"> Yamaha R15 Motorcycle Rental</span>
      </nav>

      {/* Rental Details */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Rental Images */}
        <div className="flex-1">
          <img src="tractor-red.jpg" alt="Yamaha R15" className="w-full rounded-lg" />
          <div className="flex gap-2 mt-2">
            <img src="tractor-red.jpg" alt="Thumbnail 1" className="w-16 h-16 cursor-pointer border rounded" />
            <img src="tractor-blue.jpg" alt="Thumbnail 2" className="w-16 h-16 cursor-pointer border rounded" />
          </div>
        </div>

        {/* Rental Info */}
        <div className="relative border-b pb-4">
          <div className="absolute right-0 top-0 dropdown dropdown-end ml-2 sm:ml-4">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-8 sm:w-10 rounded-full">
                <img alt="User Avatar" src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
              </div>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-40 sm:w-52 p-2 shadow">
              <li><a className="justify-between" href="/profile">View Profile <span className="badge">New</span></a></li>
              <li><a>Message</a></li>
              <li><a>Report</a></li>
            </ul>
          </div>
          <h1 className="text-2xl font-bold text-black mb-3">Yamaha R15 - Motorcycle Rental</h1>

          {/* Price Per Hour Display */}
          <div className="mt-4">
            <p className="text-lg font-semibold text-gray-700">
              Price: <span className="text-green-600">₹{pricePerHour} per hour</span>
            </p>
          </div>

          {/* Location Selection */}
          <div className="mt-4 border-b pb-4">
            <p className="font-semibold">Pickup Location:</p>
            <div className="flex gap-2 mt-2">
              {["Downtown", "Airport", "City Center"].map((location) => (
                <button key={location} className={`px-4 py-2 rounded border ${selectedLocation === location ? "bg-yellow-500 text-white" : "bg-white border-gray-300"}`} onClick={() => setSelectedLocation(location)}>
                  {location}
                </button>
              ))}
            </div>
          </div>

          {/* Rental Date & Time */}
          <div className="mt-4 border-b pb-4">
            <p className="font-semibold">Select Rental Date:</p>
            <input type="date" className="w-full p-2 border rounded mt-2" value={rentalDate} onChange={(e) => setRentalDate(e.target.value)} />
            <p className="font-semibold mt-4">Select starting Time:</p>
            <input type="time" className="w-full p-2 border rounded mt-2" value={rentalTime} onChange={(e) => setRentalTime(e.target.value)} />
            <p className="font-semibold mt-4">Select Ending Time:</p>
            <input type="time" className="w-full p-2 border rounded mt-2" value={rentalEndTime} onChange={(e) => setRentalEndTime(e.target.value)} />
          </div>

          {/* Total Price Calculation */}
          <div className="mt-4 border-b pb-4">
            <p className="font-semibold">Total Price:</p>
            <p className="text-xl font-bold text-green-600">₹{calculateTotalPrice()}</p>
          </div>

          {/* Booking Status */}
          {bookingStatus && (
            <div className="mt-4">
              <p className={`text-lg font-semibold ${bookingStatus.includes("successful") ? "text-green-600" : "text-red-600"}`}>
                {bookingStatus}
              </p>
            </div>
          )}

          {/* Rental Duration */}
          <div className="mt-4 flex flex-col md:flex-row gap-4 border-b pb-4">
            <div className="flex gap-2">
              <button className="px-6 py-2 bg-yellow-500 text-white rounded">Add to Cart</button>
              <button className="px-6 py-2 bg-gray-500 text-white rounded">Move to Wishlist</button>
              <button onClick={handleBooking} className="px-6 py-2 bg-red-600 text-white rounded">Book Now</button>
            </div>
          </div>

          {/* Ratings & Reviews Section */}
          <div className="mt-7">
            <h2 className="text-xl font-semibold mb-4">Ratings & Reviews</h2>
            <div className="flex flex-col md:flex-row gap-6">
              {/* Rating Overview */}
              <div className="flex-1">
                <div className="text-3xl font-bold">4.1<span className="text-gray-500 text-lg"> ★</span></div>
                <p className="text-gray-600">70,851 Ratings & 4,581 Reviews</p>
                <div className="mt-2 space-y-1">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center">
                      <span className="text-gray-700 w-5">{star}★</span>
                      <div className="w-48 bg-gray-200 h-2 mx-2">
                        <div className="bg-green-500 h-2" style={{ width: `${star * 20}%` }}></div>
                      </div>
                      <span className="w-5 text-gray-700">123,122,21</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review Cards */}
              <div className="flex-1">
                {reviews.map((review) => (
                  <div key={review.id} className="border p-3 rounded mb-2">
                    <p className="text-green-600 font-semibold">{review.rating}</p>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                    <div className="flex items-center mt-2">
                      {/* Like Button */}
                      <button
                        className={`flex items-center text-gray-600 hover:text-green-600 ${review.likedByUser ? "text-green-600" : ""}`}
                        onClick={() => handleLike(review.id)}
                      >
                        <FaThumbsUp className="mr-1" /> <span className="text-sm">{review.likes}</span>
                      </button>
                      {/* Dislike Button */}
                      <button
                        className={`flex items-center text-gray-600 hover:text-red-600 ml-3 ${review.dislikedByUser ? "text-red-600" : ""}`}
                        onClick={() => handleDislike(review.id)}
                      >
                        <FaThumbsDown className="mr-1" /> <span className="text-sm">{review.dislikes}</span>
                      </button>
                      {/* Toggle Down Arrow */}
                      <div className="relative ml-3">
                        <button
                          className="text-gray-600 hover:text-gray-800 focus:outline-none"
                          onClick={() => toggleDropdown(review.id)}
                        >
                          <FaChevronDown />
                        </button>
                        {/* Abuse and Report Options */}
                        {review.isDropdownOpen && (
                          <div className="absolute right-0 mt-1 bg-white border rounded shadow-lg">
                            <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                              Abuse
                            </button>
                            <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                              Report
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {/* View All Reviews Button */}
                <button className="w-full text-center text-blue-600 hover:underline mt-4">
                  View All 1,283 Reviews
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 border-b flex gap-6">
        {["Description", "Features", "Pickup & Return", "Terms"].map((tab) => (
          <button key={tab} className={`py-2 border-b-2 ${activeTab === tab ? "border-black font-bold" : "border-transparent"}`} onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-4 text-gray-700">
        {activeTab === "Description" && <p>The Yamaha R15 offers a smooth ride with its high-performance engine...</p>}
        {activeTab === "Features" && <p>Engine: 155cc | ABS Brakes | Digital Console...</p>}
        {activeTab === "Pickup & Return" && <p>Pickup available at selected locations...</p>}
        {activeTab === "Terms" && <p>Driver must be 18+ with a valid license...</p>}
      </div>

      {/* Related Rentals */}
      <SimilarProducts />
      <Products />
    </div>
  );
}