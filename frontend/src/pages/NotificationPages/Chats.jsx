import { useState } from "react";
import { Users, Send } from "lucide-react";

const Chats = () => {
  const usersList = [
    { id: 1, name: "Alice", profilePic: "vite.svg" },
    { id: 2, name: "Bob", profilePic: "vite.svg" },
  ];

  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState({});
  const [messageText, setMessageText] = useState("");

  const sendMessage = () => {
    if (!messageText.trim() || !selectedUser) return;
    setMessages((prev) => ({
      ...prev,
      [selectedUser.id]: [
        ...(prev[selectedUser.id] || []),
        { text: messageText, sender: "You", timestamp: new Date() },
      ],
    }));
    setMessageText("");
  };

  return (
    <div className="h-screen flex">
      {/* Sidebar */}
      <aside className="w-1/4 bg-gray-400 text-white p-4">
        <div className="mb-4 flex items-center gap-2">
          <Users className="size-6" />
          <span className="font-medium">Contacts</span>
        </div>

        {usersList.map((user) => (
          <button
            key={user.id}
            onClick={() => setSelectedUser(user)}
            className={`flex items-center gap-3 p-2 w-full rounded-lg 
                        hover:bg-gray-700 transition ${
                          selectedUser?.id === user.id ? "bg-gray-700" : ""
                        }`}
          >
            <img src={user.profilePic} className="w-10 h-10 rounded-full" alt="User" />
            <span>{user.name}</span>
          </button>
        ))}
      </aside>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col bg-gray-100">
        {/* Chat Header */}
        <div className="p-4 bg-white border-b">
          {selectedUser ? <h2 className="text-xl font-semibold">{selectedUser.name}</h2> : "Select a User"}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {selectedUser &&
            (messages[selectedUser.id] || []).map((msg, index) => (
              <div key={index} className={`chat ${msg.sender === "You" ? "chat-end" : "chat-start"}`}>
                <p className="bg-blue-500 text-white p-2 rounded-md max-w-xs">{msg.text}</p>
                <span className="text-xs text-gray-500">{msg.sender}</span>
              </div>
            ))}
        </div>

        {/* Message Input */}
        {selectedUser && (
          <div className="p-4 bg-white border-t flex items-center gap-2">
            <input
              type="text"
              className="flex-1 p-2 border rounded"
              placeholder="Type a message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            />
            <button className="btn btn-primary" onClick={sendMessage}>
              <Send size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chats;
