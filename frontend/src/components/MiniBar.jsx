import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const navItems = [
  {
    name: "Rentals",
    image: "car2.jpg",
    subLinks: ["Cars", "Bikes", "Tractors", "JCBs", "Boats", "Buses", "Vans"],
  },
  {
    name: "Electronics",
    image: "car2.jpg",
    subLinks: ["Laptops", "Cameras", "Mobiles", "TVs", "Smartwatches", "Headphones", "Tablets"],
  },
  {
    name: "Properties",
    image: "car2.jpg",
    subLinks: ["Houses", "Flats", "Offices", "Shops", "Warehouses", "PGs", "Farms"],
  },
  {
    name: "Tools",
    image: "car2.jpg",
    subLinks: ["Farming", "Construction", "Mechanical", "Carpentry", "Gardening", "Plumbing", "Electrical"],
  },
  {
    name: "Furniture",
    image: "car2.jpg",
    subLinks: ["Sofas", "Beds", "Tables", "Chairs", "Cabinets", "Shelves", "Cupboards"],
  },
  {
    name: "Fashion",
    image: "car2.jpg",
    subLinks: ["Clothing", "Shoes", "Bags", "Jewelry", "Watches", "Sunglasses", "Hats"],
  },
  {
    name: "Services",
    image: "car2.jpg",
    subLinks: ["Cleaning", "Plumbing", "Electrical", "Car Repair", "AC Repair", "Painting", "Shifting"],
  },
  {
    name: "Sports",
    image: "car2.jpg",
    subLinks: ["Football", "Cricket", "Badminton", "Basketball", "Cycling", "Swimming", "Tennis"],
  },
  {
    name: "Music",
    image: "car2.jpg",
    subLinks: ["Guitars", "Pianos", "Drums", "Microphones", "Speakers", "Headphones", "Violins"],
  },
];

const MiniBar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <nav className="hidden lg:flex shadow-lg bg-white p-4 justify-center space-x-12 relative rounded-xl">
      {navItems.map((item, index) => (
        <div
          key={index}
          className="relative group cursor-pointer flex flex-col items-center"
          onMouseEnter={() => setOpenDropdown(index)}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {/* Navbar Icon + Name */}
          <div className="flex flex-col items-center text-gray-800 hover:text-[#007bff] font-medium transition-transform duration-300 ease-in-out">
            <div className="relative w-14 h-14 overflow-hidden rounded-full shadow-md">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:translate-y-[-3px]"
              />
            </div>
            <div className="flex items-center space-x-1 mt-1 text-lg">
              <span>{item.name}</span>
              {openDropdown === index ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
            </div>
          </div>

          {/* Dropdown Menu */}
          {openDropdown === index && (
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-0 shadow-xl rounded-lg w-56 z-50 bg-white py-3 border border-gray-200">
              {item.subLinks.map((subLink, subIndex) => (
                <a
                  key={subIndex}
                  href="#"
                  className="block px-4 py-2 text-gray-700 hover:bg-[#007bff] hover:text-white rounded-md transition-all duration-300"
                >
                  {subLink}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};

export default MiniBar;
