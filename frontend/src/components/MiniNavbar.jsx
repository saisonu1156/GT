import { useState } from "react";
import { FaChevronDown, FaChevronUp, FaChevronRight } from "react-icons/fa";

const MiniNavbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubDropdown, setOpenSubDropdown] = useState(null);

  const navLinks = [
    { name: "Rentals", subLinks: ["Cars", "Bikes", "Tractors", "JCBs", "Boats", "Buses", "Vans"] },
    { name: "Electronics", subLinks: ["Laptops", "Cameras", "Mobiles", "TVs", "Smartwatches", "Headphones", "Tablets"] },
    { name: "Properties", subLinks: ["Houses", "Flats", "Offices", "Shops", "Warehouses", "PGs", "Farms"] },
    { name: "Tools", subLinks: ["Farming", "Construction", "Mechanical", "Carpentry", "Gardening", "Plumbing", "Electrical"] },
    { name: "Furniture", subLinks: ["Sofas", "Beds", "Tables", "Chairs", "Cabinets", "Shelves", "Cupboards"] },
    { name: "Fashion", subLinks: ["Clothing", "Shoes", "Bags", "Jewelry", "Watches", "Sunglasses", "Hats"] },
    { name: "Services", subLinks: ["Cleaning", "Plumbing", "Electrical", "Car Repair", "AC Repair", "Painting", "Shifting"] },
    { name: "Sports", subLinks: ["Football", "Cricket", "Badminton", "Basketball", "Cycling", "Swimming", "Tennis"] },
    { name: "Music", subLinks: ["Guitars", "Pianos", "Drums", "Microphones", "Speakers", "Headphones", "Violins"] },
  ];

  const subNavLinks = {
    Cars: ["Sedan", "SUV", "Hatchback", "Convertible", "Coupe", "Pickup", "Luxury"],
    Bikes: ["Sports Bike", "Cruiser", "Scooter", "Touring", "Dirt Bike", "Electric Bike", "Moped"],
    Laptops: ["Gaming", "Business", "Ultrabook", "2-in-1", "Macbook", "Chromebook", "Workstation"],
    Houses: ["Apartments", "Villas", "Bungalows", "Farmhouses", "Duplex", "Row Houses", "Penthouses"],
    Farming: ["Tractors", "Harvesters", "Plows", "Tillers", "Seeders", "Sprayers", "Irrigation Tools"],
    Sofas: ["Recliners", "Sectionals", "Loveseats", "Sofa Beds", "L-Shaped", "U-Shaped", "Modular"],
  };

  return (
    <nav className="bg-white shadow-md p-3 flex justify-center space-x-6 relative">
      {navLinks.map((link, index) => (
        <div
          key={index}
          className="relative group cursor-pointer"
          onMouseEnter={() => setOpenDropdown(index)}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {/* Main Nav Links */}
          <div className="flex items-center space-x-1 text-gray-700 hover:text-black font-semibold">
            <span>{link.name}</span>
            {openDropdown === index ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
          </div>

          {/* First Level Dropdown */}
          {openDropdown === index && (
            <div className="absolute left-0 mt-0 bg-white shadow-lg rounded-lg w-48 z-50">
              {link.subLinks.map((sublink, subIndex) => (
                <div
                  key={subIndex}
                  className="relative group"
                  onMouseEnter={() => setOpenSubDropdown(sublink)}
                  onMouseLeave={() => setOpenSubDropdown(null)}
                >
                  <div className="flex items-center justify-between px-4 py-2 text-gray-600 hover:bg-gray-100">
                    <span>{sublink}</span>
                    {subNavLinks[sublink] && <FaChevronRight size={12} />}
                  </div>

                  {/* Second Level Dropdown */}
                  {openSubDropdown === sublink && subNavLinks[sublink] && (
                    <div className="absolute left-full top-0  bg-white  shadow-lg rounded-lg w-48 ml-0">
                      {subNavLinks[sublink].map((subNav, subNavIndex) => (
                        <a
                          key={subNavIndex}
                          href="#"
                          className="block px-4 py-2 z-0 text-gray-600 hover:bg-gray-100"
                        >
                          {subNav}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};

export default MiniNavbar;
