import React, { useState } from "react";
import { FaComments } from "react-icons/fa";

const BookingRequests = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "booking-request",
      item: "Camera",
      renter: { name: "John Doe", profilePic: "vite.svg" },
      dates: { start: "2023-10-15", end: "2023-10-20" },
      price: "$150",
      status: "pending",
    },
    {
      id: 2,
      type: "booking-request",
      item: "Lens",
      renter: { name: "Jane Doe", profilePic: "vite.svg" },
      dates: { start: "2023-10-25", end: "2023-10-30" },
      price: "$100",
      status: "pending",
    },
  ]);

  const handleAcceptRequest = (id) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, status: "accepted" } : notif
      )
    );
  };

  const handleRejectRequest = (id) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, status: "rejected" } : notif
      )
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Booking Requests</h2>
      {notifications.map((notif) => (
        <div key={notif.id} className="bg-white p-4 rounded-lg shadow mb-4">
          <div className="flex items-center">
            <img
              src={notif.renter.profilePic}
              alt={notif.renter.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="ml-4">
              <p className="font-semibold">{notif.renter.name}</p>
              <p className="text-sm text-gray-600">
                {notif.dates.start} to {notif.dates.end}
              </p>
              <p className="text-sm text-gray-600">{notif.price}</p>
            </div>
            <div className="ml-auto flex space-x-2">
              {notif.status === "pending" ? (
                <>
                  <button
                    onClick={() => handleAcceptRequest(notif.id)}
                    className="bg-green-500 text-white px-4 py-2 rounded"
                  >
                    ✅ Accept
                  </button>
                  <button
                    onClick={() => handleRejectRequest(notif.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    ❌ Reject
                  </button>
                </>
              ) : notif.status === "accepted" ? (
                <button className="bg-blue-500 text-white px-4 py-2 rounded flex items-center space-x-2">
                  <FaComments /> <span>Chat</span>
                </button>
              ) : (
                <p className="text-red-500 font-semibold">Rejected</p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BookingRequests;
