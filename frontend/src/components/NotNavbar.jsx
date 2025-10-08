import { Search, X, Menu, Heart, ShoppingBag, Bell } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const NotNavbar = () => {
  const [searchText, setSearchText] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-red-200 text-center py-1 text-xs sm:text-sm font-semibold">
        Get Free delivery on orders above $50
      </div>

      {/* Navbar (Static) */}
      <div className="navbar bg-base-100 shadow-lg px-2 md:px-4 flex justify-between items-center static">
        {/* Sidebar Toggle for Small Screens */}
        <div className="md:hidden">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Logo */}
        <div className="text-lg sm:text-xl font-bold">
          <a href="/">GT</a>
        </div>

        {/* Search Bar */}
        <div className="relative flex items-center border border-gray-300 rounded-lg px-2 sm:px-3 py-1 w-40 sm:w-64">
          <Search className="w-4 sm:w-5 h-4 sm:h-5 text-gray-500" />
          <input
            type="text"
            className="flex-1 px-1 sm:px-2 py-1 outline-none border-none text-xs sm:text-sm"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          {searchText && (
            <button onClick={() => setSearchText("")}>
              <X className="w-4 sm:w-5 h-4 sm:h-5 text-gray-500 hover:text-red-500" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-3 sm:gap-5 text-xs sm:text-sm font-medium">
            <li><a href="/" className="hover:text-blue-500">Home</a>
            </li>
          <li><a href="/allfeed" className="hover:text-blue-500">Browse Listings</a></li>
          <li><a href="/aboutus" className="hover:text-blue-500">About Us</a></li>
          <li><a href="/login" className="hover:text-blue-500 font-semibold">Login & Signup</a></li>
          <li><a href="/howitworks" className="hover:text-blue-500">Become Lender</a></li>

          {/* Notifications with Badge */}
          {/* <li>
            <a href="/notifications" className="hover:text-blue-500 flex items-center gap-1 relative">
              <Bell className="w-6 h-6" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.4">
                  {notificationCount}
                </span>
              )}
            </a>
          </li> */}

          {/* <li><a href="/wishlist" className="hover:text-blue-500"><Heart /></a></li> */}
          {/* <li>
            <a href="/cart" className="hover:text-blue-500 flex items-center gap-1">
              <ShoppingBag />
              <span>Cart</span>
            </a>
          </li> */}
        </ul>

        {/* Profile Dropdown */}
        <div className="dropdown dropdown-end ml-2 sm:ml-4">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-8 sm:w-10 rounded-full">
              <img alt="User Avatar" src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
            </div>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-40 sm:w-52 p-2 shadow">
            <li><a className="justify-between" href="/profile">Profile <span className="badge">New</span></a></li>
            <li><a>Settings</a></li>
            {/* <li><a href="">My Listings</a></li> */}
            <li><a>Logout</a></li>
          </ul>
        </div>
      </div>

      {/* Sidebar for Small Screens */}
      {sidebarOpen && (
        <motion.div
          initial={{ x: -250 }}
          animate={{ x: 0 }}
          exit={{ x: -250 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 h-full w-60 bg-white shadow-lg z-50 flex flex-col p-4 md:hidden"
        >
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-bold">GT</span>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>
          <ul className="space-y-4 text-md font-medium">
            <li><a href="#" className="hover:text-blue-500">Products</a></li>
            <li><a href="#" className="hover:text-blue-500">Services</a></li>
            <li><a href="#" className="hover:text-blue-500">Take & Pay</a></li>
            <li><a href="#" className="hover:text-blue-500">About Us</a></li>
            <li><a href="/login" className="hover:text-blue-500 font-semibold">Login & Signup</a></li>
          </ul>
        </motion.div>
      )}
    </>
  );
};

export default NotNavbar;
