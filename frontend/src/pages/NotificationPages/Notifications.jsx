import React from "react";

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      type: "payment-confirmation",
      message: "Payment of $150 received for Camera rental.",
      amount: "$150",
      item: "Camera",
      status: "read",
    },
    {
      id: 2,
      type: "booking-status",
      message: "Your booking request for Camera has been accepted.",
      item: "Camera",
      renter: "John Doe",
      dates: { start: "2023-10-15", end: "2023-10-20" },
      status: "accepted",
    },
    {
      id: 3,
      type: "booking-status",
      message: "Your booking request for Lens has been rejected.",
      item: "Lens",
      renter: "Jane Doe",
      dates: { start: "2023-10-25", end: "2023-10-30" },
      status: "rejected",
    },
    {
      id: 4,
      type: "system-alert",
      message: "Your account has been verified.",
      status: "unread",
    },
  ];

  // Function to render notification based on type
  const renderNotification = (notif) => {
    switch (notif.type) {
      case "payment-confirmation":
        return (
          <div className="bg-white p-4 rounded-lg shadow mb-4">
            <p className="text-sm text-gray-600">
              💰 <strong>Payment Received:</strong> {notif.message}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Amount: <span className="font-semibold">{notif.amount}</span>
            </p>
            <p className="text-sm text-gray-500">
              Item: <span className="font-semibold">{notif.item}</span>
            </p>
          </div>
        );

      case "booking-status":
        return (
          <div className="bg-white p-4 rounded-lg shadow mb-4">
            <p className="text-sm text-gray-600">
              {notif.status === "accepted" ? "✅" : "❌"} <strong>Booking {notif.status}:</strong>{" "}
              {notif.message}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Renter: <span className="font-semibold">{notif.renter}</span>
            </p>
            <p className="text-sm text-gray-500">
              Dates:{" "}
              <span className="font-semibold">
                {notif.dates.start} to {notif.dates.end}
              </span>
            </p>
          </div>
        );

      case "system-alert":
        return (
          <div className="bg-white p-4 rounded-lg shadow mb-4">
            <p className="text-sm text-gray-600">
              🔔 <strong>System Alert:</strong> {notif.message}
            </p>
          </div>
        );

      default:
        return (
          <div className="bg-white p-4 rounded-lg shadow mb-4">
            <p className="text-sm text-gray-600">{notif.message}</p>
          </div>
        );
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Notifications</h2>
      {notifications.map((notif) => (
        <div key={notif.id}>{renderNotification(notif)}</div>
      ))}
    </div>
  );
};

export default Notifications;