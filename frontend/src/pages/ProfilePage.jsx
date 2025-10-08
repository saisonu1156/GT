import { useState } from "react";
import { FaUser, FaWallet, FaCog, FaSignOutAlt, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import Myorders from "./Profileinfo/Myorders";
import Wallet from "./Profileinfo/Wallet";
import Settings from "./Profileinfo/Settings";
import ProfileInformation from "./Profileinfo/ProfileInformation";
import { useUserStore } from "../store/useUserStore";
import { useAuthStore } from "../store/useAuthStore";

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const {authUser}=useAuthStore();
  

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-100 relative">
      {/* Sidebar - Always Visible on lg and larger */}
      <aside
        className={`bg-white shadow-md p-4 fixed inset-y-0 left-0 transform transition-transform duration-300 ease-in-out z-50
        ${sidebarOpen ? "translate-x-0 w-3/4 sm:w-1/3 md:w-64" : "-translate-x-full"} lg:translate-x-0 lg:w-64`}
      >
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center space-x-3"><a href="/">
            <img src="vite.svg" alt="Profile" className="w-12 h-12 rounded-full" /></a>
            <div>
              <h2 className="text-lg font-semibold">{authUser.fullName || "User Name"}</h2>
              <p className="text-sm text-gray-500">{authUser.email || "User email"}</p>
            </div>
          </div>
          {/* Close Button for Small Screens */}
          <button onClick={() => setSidebarOpen(false)} className="text-gray-700 lg:hidden">
            <FaTimes size={22} />
          </button>
        </div>

        <nav className="mt-4 space-y-2">
          <button className={`flex items-center space-x-2 p-2 w-full text-left rounded-md hover:bg-gray-200 ${activeTab === "profile" ? "bg-gray-300" : ""}`} onClick={() => handleTabClick("profile")}>
            <FaUser /> <span>Profile Information</span>
          </button>
          <button className={`flex items-center space-x-2 p-2 w-full text-left rounded-md hover:bg-gray-200 ${activeTab === "orders" ? "bg-gray-300" : ""}`} onClick={() => handleTabClick("orders")}>
            <FaShoppingCart /> <span>My Orders</span>
          </button>
          <button className={`flex items-center space-x-2 p-2 w-full text-left rounded-md hover:bg-gray-200 ${activeTab === "wallet" ? "bg-gray-300" : ""}`} onClick={() => handleTabClick("wallet")}>
            <FaWallet /> <span>Wallet</span>
          </button>
          <button className={`flex items-center space-x-2 p-2 w-full text-left rounded-md hover:bg-gray-200 ${activeTab === "settings" ? "bg-gray-300" : ""}`} onClick={() => handleTabClick("settings")}>
            <FaCog /> <span>Settings</span>
          </button>
          <button className="flex items-center space-x-2 p-2 w-full text-left rounded-md text-red-600 hover:bg-red-200">
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Backdrop for Small Screens */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-white bg-opacity-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Toggle Button for md and sm Screens Only */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 bg-white text-black p-2 rounded-full shadow-md z-50 hover:bg-gray-200 transition"
      >
        <FaBars size={20} />
      </button>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-6 bg-white shadow-lg m-2 rounded-lg">
        {activeTab === "profile" && <ProfileInformation />}
        {activeTab === "orders" && <Myorders />}
        {activeTab === "wallet" && <Wallet />}
        {activeTab === "settings" && <Settings />}
      </main>
    </div>
  );
};

export default ProfilePage;