import './App.css';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Home from './components/Home.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import About from './pages/About.jsx';
import KartPage from './pages/KartPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import { useEffect, useState } from "react";
import ProfilePage from "./pages/ProfilePage.jsx";
import MessagesNotificationsPage from './pages/MessagesNotificationsPage.jsx';
import FilterPage from './pages/FilterPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import Listings from './pages/Listing.jsx';
import { Toaster } from "react-hot-toast";
import NotNavbar from './components/NotNavbar.jsx';
import { useAuthStore } from './store/useAuthStore.js';

function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true); // Add a loading state

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.removeItem("theme");

    // Simulate loading state
    setTimeout(() => setIsLoading(false), 2000); // 2 seconds delay for loading spinner
  }, []);

  if (isLoading && isCheckingAuth)  // ✅ Fixed bitwise operator issue
    return (
      <div className="flex items-center justify-center h-screen">
        {/* DaisyUI Loader Spinner */}
        <div className="w-16 h-16 border-8 border-dashed border-primary rounded-full animate-spin"></div>
      </div>
    );

  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      {/* ✅ Pass `authUser` as a prop */}
      <AppContent authUser={authUser} />
    </Router>
  );
}

function AppContent({ authUser }) {  // ✅ Receive `authUser` as a prop
  const location = useLocation();
  const hideNavAndFooter = location.pathname === "/profile"; // Hide Navbar & Footer on Profile Page

  return (
    <div className="min-h-screen flex flex-col">
      {/* ✅ Now `authUser` is correctly passed */}
      {!hideNavAndFooter && (authUser ? <Navbar /> : <NotNavbar />)}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/"/> } />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/cart" element={<KartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path='/howitworks' element={<HowItWorks />} />
        <Route path='/profile' element={authUser ? <ProfilePage/> : <Navigate to="/login"/> } />
        <Route path='/notifications' element={<MessagesNotificationsPage />} />
        <Route path='/allfeed' element={<FilterPage />} />
        <Route path='/item' element={<ProductPage />} />
        <Route path='/listyours' element={<Listings />} />
  
      </Routes>

      {!hideNavAndFooter && <Footer />}
    </div>
  );
}

export default App;
