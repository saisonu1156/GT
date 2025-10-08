import { Search, X, Menu, Heart, ShoppingBag, Bell } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();
  const [searchText, setSearchText] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login"); // Redirect to login after logout
  };

  return (
    <>
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-1 text-xs sm:text-sm font-semibold">
        Get Free delivery on orders above $50
      </div>
      
      {/* Navbar */}
      <div className="navbar bg-white shadow-lg px-2 md:px-4 flex justify-between items-center static border-b-2 border-indigo-100">
        <div className="md:hidden">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-indigo-700" />
          </button>
        </div>

        {/* Logo */}
        <div className="text-lg sm:text-xl font-bold text-indigo-700">
          <a href="/">GT</a>
        </div>

        {/* Search Bar */}
        <div className="relative flex items-center border border-indigo-300 rounded-lg px-2 sm:px-3 py-1 w-40 sm:w-64">
          <Search className="w-4 sm:w-5 h-4 sm:h-5 text-indigo-500" />
          <input
            type="text"
            className="flex-1 px-1 sm:px-2 py-1 outline-none border-none text-xs sm:text-sm"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          {searchText && (
            <button onClick={() => setSearchText("")}> 
              <X className="w-4 sm:w-5 h-4 sm:h-5 text-indigo-500 hover:text-red-500" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-3 sm:gap-5 text-xs sm:text-sm font-medium text-indigo-700">
          <li><a href="/allfeed" className="hover:text-purple-500">Browse Listings</a></li>
          <li><a href="/aboutus" className="hover:text-purple-500">About Us</a></li>
          <li><a href="/howitworks" className="hover:text-purple-500">Become Lender</a></li>
          <li>
            <a href="/notifications" className="hover:text-purple-500 flex items-center gap-1 relative">
              <Bell className="w-6 h-6" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.4">
                  {notificationCount}
                </span>
              )}
            </a>
          </li>
          <li><a href="/wishlist" className="hover:text-purple-500"><Heart /></a></li>
          <li>
            <a href="/cart" className="hover:text-purple-500 flex items-center gap-1">
              <ShoppingBag />
              <span>Cart</span>
            </a>
          </li>
        </ul>

        {/* Profile Dropdown */}
        {authUser ? (
          <div className="dropdown dropdown-end ml-2 sm:ml-4">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-15 sm:w-10 rounded-full h-14 border-2 border-indigo-400">
                <img alt="User Avatar" src={authUser.profilepic} />
              </div>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-white rounded-box z-10 mt-3 w-40 sm:w-52 p-2 shadow border border-indigo-100">
              <li><a href="/profile">Profile</a></li>
              <li><a>Settings</a></li>
              <li><a href="/listings">My Listings</a></li>
              <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
          </div>
        ) : (
          <a href="/login" className="hover:text-purple-500 font-semibold">Login & Signup</a>
        )}
      </div>

      {/* Sidebar for Small Screens */}
      {sidebarOpen && (
        <motion.div
          initial={{ x: -250 }}
          animate={{ x: 0 }}
          exit={{ x: -250 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 h-full w-60 bg-white shadow-lg z-50 flex flex-col p-4 md:hidden border-r-2 border-indigo-100"
        >
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-bold text-indigo-700">GT</span>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6 text-indigo-700" />
            </button>
          </div>
          <ul className="space-y-4 text-md font-medium text-indigo-700">
            <li><a href="/allfeed" className="hover:text-purple-500">Browse Listings</a></li>
            <li><a href="/aboutus" className="hover:text-purple-500">About Us</a></li>
            <li><a href="/howitworks" className="hover:text-purple-500">Become Lender</a></li>
            <li>
              <a href="/notifications" className="hover:text-purple-500 flex items-center gap-2">
                <Bell className="w-5 h-5" /> Notifications
                {notificationCount > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{notificationCount}</span>
                )}
              </a>
            </li>
            {authUser ? (
              <li><button onClick={handleLogout} className="hover:text-red-500">Logout</button></li>
            ) : (
              <li><a href="/login" className="hover:text-purple-500 font-semibold">Login & Signup</a></li>
            )}
          </ul>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;