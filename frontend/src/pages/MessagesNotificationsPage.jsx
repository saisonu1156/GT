import React, { useState } from "react";
import { FaBell, FaComments, FaShoppingCart } from "react-icons/fa";
import BookingRequests from "./NotificationPages/BookingRequests";
import Notifications from "./NotificationPages/Notifications";
import Chats from "./NotificationPages/Chats";

const MessagesNotificationsPage = () => {
  const [activeTab, setActiveTab] = useState("booking-requests");

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Sidebar */}
      <div className="w-1/5 bg-white p-4 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Inbox</h2>
        <ul>
          <li className="mb-2">
            <button
              className={`flex items-center w-full p-2 hover:bg-gray-100 rounded ${
                activeTab === "booking-requests" ? "bg-gray-200" : ""
              }`}
              onClick={() => setActiveTab("booking-requests")}
            >
              <FaShoppingCart />
              <span className="ml-2">Booking Requests</span>
            </button>
          </li>
          <li className="mb-2">
            <button
              className={`flex items-center w-full p-2 hover:bg-gray-100 rounded ${
                activeTab === "notifications" ? "bg-gray-200" : ""
              }`}
              onClick={() => setActiveTab("notifications")}
            >
              <FaBell />
              <span className="ml-2">Notifications</span>
            </button>
          </li>
          <li className="mb-2">
            <button
              className={`flex items-center w-full p-2 hover:bg-gray-100 rounded ${
                activeTab === "chats" ? "bg-gray-200" : ""
              }`}
              onClick={() => setActiveTab("chats")}
            >
              <FaComments />
              <span className="ml-2">Chats</span>
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {activeTab === "booking-requests" && <BookingRequests />}
        {activeTab === "notifications" && <Notifications />}
        {activeTab === "chats" && <Chats />}
      </div>
    </div>
  );
};

export default MessagesNotificationsPage;
