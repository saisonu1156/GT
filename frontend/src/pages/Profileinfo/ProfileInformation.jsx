import { 
  FaEdit, FaTrash, FaStar, FaThumbsUp, FaThumbsDown, 
  FaWallet, FaCheckCircle, FaPlus, FaMapMarkerAlt, 
  FaTag, FaCamera 
} from "react-icons/fa";
import React, { useEffect, useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useUserStore } from "../../store/useUserStore";

const ProfileInformation = () => {
  const [rating] = useState(4.6);
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const { userListings, getUserListings, isLoading } = useUserStore();
  const [selectedImg, setSelectedImg] = useState(authUser?.profilepic || "hero.png");

  useEffect(() => {
    getUserListings();
  }, [getUserListings]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilepic: base64Image });
    };
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-6 text-gray-800 overflow-hidden">
      {/* Profile Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-6">
        <div className="relative w-24 h-24 flex-shrink-0">
          <img
            src={selectedImg}
            alt="Profile"
            className={`w-full h-full rounded-full border-4 border-gray-200 ${isUpdatingProfile ? "opacity-50" : ""}`}
          />
          {isUpdatingProfile && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 rounded-full">
              <span className="text-white text-xs font-bold animate-pulse">Updating...</span>
            </div>
          )}
          <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-gray-800 p-2 rounded-full cursor-pointer">
            <FaCamera className="text-white" />
            <input type="file" id="avatar-upload" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={isUpdatingProfile} />
          </label>
          <span className="absolute top-0 left-0 p-1 text-white text-xs font-bold rounded-full bg-green-500">
            ⭐ {rating.toFixed(1)}
          </span>
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">{authUser?.fullName || "Sai Sonu"}</h2>
          <p className="text-gray-500 text-sm">{authUser?.email || "saisonu@example.com"}</p>
          <span className="inline-block bg-indigo-600 text-white px-3 py-1 rounded-lg mt-2 text-sm shadow-lg">{authUser.role||"Renter"}</span>
        </div>
      </div>

      {/* Earnings Overview */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-4">Earnings Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 bg-blue-50 rounded-lg text-center md:text-left">
            <p className="text-gray-600 text-sm">Total Earnings</p>
            <p className="text-xl font-bold">$2,500</p>
          </div>
          <div className="p-3 bg-yellow-50 rounded-lg text-center md:text-left">
            <p className="text-gray-600 text-sm">Pending Payments</p>
            <p className="text-xl font-bold">$500</p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg text-center md:text-left">
            <p className="text-gray-600 text-sm">Withdraw Funds</p>
            <button className="flex justify-center md:justify-start items-center space-x-2 mt-2 text-blue-600 text-sm">
              <FaWallet /> <span>Connect Wallet</span>
            </button>
          </div>
        </div>
      </div>

      {/* Rental Listings */}
      <div className="mt-4">
        <div className="flex items-center justify-between w-full mb-3">
          <h3 className="text-lg font-semibold">Rental Listings</h3>
          <button className="flex items-center space-x-2 bg-indigo-600 text-white px-3 py-1 rounded-md text-xs hover:bg-indigo-700 transition">
            <FaPlus className="text-sm" /> <span>List New Item</span>
          </button>
        </div>

        {isLoading ? (
          <p className="text-center text-gray-500">Loading listings...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {userListings.length > 0 ? (
                  userListings.map((item) => {
                    console.log("Item Data:", item); // Debugging log
                    return (
                      <div
                        key={item._id}
                        className="relative p-4 border rounded-lg bg-gray-50 hover:shadow-2xl transition"
                      >
                        {/* Ensure status is displayed properly */}
                        <div
                            className={`absolute top-0 right-0 px-2 py-1 text-xs font-bold rounded-bl-lg 
                              ${item.availability ? "bg-green-500" : "bg-red-500"} text-white`}
                          >
                            {item.availability ? "Available" : "Booked"}
                          </div>


                        <img
                          src={item.images}
                          alt={item.name}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <div className="mt-4">
                          <p className="font-medium text-lg">{item.name}</p>
                          <p className="text-gray-600 text-sm mt-2">{item.description}</p>

                          {/* Properly Render Location */}
                          <div className="flex items-center space-x-2 mt-2 text-gray-600">
                            <FaMapMarkerAlt className="text-gray-500" />
                            <p className="text-sm">
                              {item.location
                                ? `${item.location.city}, ${item.location.state}, ${item.location.country}`
                                : "Location not available"}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center text-gray-500">No listings available</p>
                )}

          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileInformation;
