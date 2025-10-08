import React, { useState } from "react";
import { FaLock, FaTrashAlt, FaCheckCircle } from "react-icons/fa";

const Settings = () => {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1234567890",
    address: "123 Main St, City, Country",
    notifications: true,
    newsletter: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-4 sm:p-8 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 text-center text-gray-800">
          Account Settings
        </h1>

        {/* Profile Settings */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-sm sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-700">
            Profile Information
          </h2>
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-600">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full p-1.5 sm:p-2 text-sm border border-gray-300 rounded-md shadow-sm focus:ring-1 focus:ring-blue-100 transition"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-600">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 block w-full p-1.5 sm:p-2 border text-sm border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-600">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-1 block w-full p-1.5 sm:p-2 border text-sm border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-600">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="mt-1 block w-full p-1.5 sm:p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
            </div>
          </form>
        </div>

        {/* Notification Preferences */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-sm sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-700">
            Notification Preferences
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <input
                type="checkbox"
                name="notifications"
                checked={formData.notifications}
                onChange={handleChange}
                className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label className="text-xs sm:text-sm text-gray-700">
                Enable Notifications
              </label>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
                className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label className="text-xs sm:text-sm text-gray-700">
                Subscribe to Newsletter
              </label>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-sm sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-700">
            Security
          </h2>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button className="w-full sm:w-auto flex items-center space-x-1 sm:space-x-2 bg-blue-500 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm hover:bg-blue-600 transition shadow">
              <FaLock /> <span>Change Password</span>
            </button>
            <button className="w-full sm:w-auto flex items-center space-x-1 sm:space-x-2 bg-red-500 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm hover:bg-red-600 transition shadow">
              <FaTrashAlt /> <span>Deactivate Account</span>
            </button>
          </div>
        </div>

        {/* Save Changes Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-green-500 text-white px-4 py-1.5 sm:px-6 sm:py-2 rounded-lg flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm hover:bg-green-600 transition shadow-lg"
          >
            <FaCheckCircle /> <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
