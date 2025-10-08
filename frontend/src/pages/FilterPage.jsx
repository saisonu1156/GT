import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import MiniNavbar from "../components/MiniNavbar";

const rentals = [
    { id: 1, name: "Yamaha R15", category: "Sports Bike", price: 500, rating: 5, available: true, distance: 2, location: "Bangalore", owner: "Ravi Kumar", condition: "Good", yearsUsed: 2 },
    { id: 2, name: "Hero Splendor", category: "Commuter Bike", price: 300, rating: 4, available: false, distance: 5, location: "Hyderabad", owner: "Amit Sharma", condition: "Average", yearsUsed: 4 },
    { id: 3, name: "Pulsar 220", category: "Sports Bike", price: 400, rating: 3, available: true, distance: 8, location: "Delhi", owner: "Sunil Verma", condition: "Good", yearsUsed: 3 },
    { id: 4, name: "Suzuki Gixxer", category: "Street Bike", price: 450, rating: 5, available: true, distance: 3, location: "Pune", owner: "Neha Joshi", condition: "New", yearsUsed: 1 },
    { id: 5, name: "KTM Duke 390", category: "Sports Bike", price: 600, rating: 4, available: false, distance: 1, location: "Mumbai", owner: "Rahul Singh", condition: "Good", yearsUsed: 2 },
    { id: 6, name: "Royal Enfield", category: "Cruiser Bike", price: 550, rating: 5, available: true, distance: 10, location: "Chennai", owner: "Suresh Reddy", condition: "Excellent", yearsUsed: 5 },
    { id: 7, name: "Bajaj Pulsar", category: "Commuter Bike", price: 350, rating: 4, available: true, distance: 7, location: "Kolkata", owner: "Priya Das", condition: "Good", yearsUsed: 3 },
    { id: 8, name: "TVS Apache", category: "Street Bike", price: 400, rating: 3, available: false, distance: 4, location: "Ahmedabad", owner: "Manish Patel", condition: "Average", yearsUsed: 4 },
    { id: 9, name: "Honda CB Shine", category: "Commuter Bike", price: 300, rating: 4, available: true, distance: 6, location: "Jaipur", owner: "Vikram Mehta", condition: "Good", yearsUsed: 2 },
    { id: 10, name: "Kawasaki Ninja", category: "Superbike", price: 700, rating: 5, available: true, distance: 9, location: "Lucknow", owner: "Arjun Tiwari", condition: "New", yearsUsed: 1 },
    { id: 11, name: "Yamaha R15", category: "Sports Bike", price: 500, rating: 5, available: true, distance: 2, location: "Bangalore", owner: "Ravi Kumar", condition: "Good", yearsUsed: 2 },
    { id: 12, name: "Hero Splendor", category: "Commuter Bike", price: 300, rating: 4, available: false, distance: 5, location: "Hyderabad", owner: "Amit Sharma", condition: "Average", yearsUsed: 4 },
    { id: 13, name: "Pulsar 220", category: "Sports Bike", price: 400, rating: 3, available: true, distance: 8, location: "Delhi", owner: "Sunil Verma", condition: "Good", yearsUsed: 3 },
    { id: 14, name: "Suzuki Gixxer", category: "Street Bike", price: 450, rating: 5, available: true, distance: 3, location: "Pune", owner: "Neha Joshi", condition: "New", yearsUsed: 1 },
    { id: 15, name: "KTM Duke 390", category: "Sports Bike", price: 600, rating: 4, available: false, distance: 1, location: "Mumbai", owner: "Rahul Singh", condition: "Good", yearsUsed: 2 },
    { id: 16, name: "Royal Enfield", category: "Cruiser Bike", price: 550, rating: 5, available: true, distance: 10, location: "Chennai", owner: "Suresh Reddy", condition: "Excellent", yearsUsed: 5 },
    { id: 17, name: "Bajaj Pulsar", category: "Commuter Bike", price: 350, rating: 4, available: true, distance: 7, location: "Kolkata", owner: "Priya Das", condition: "Good", yearsUsed: 3 },
    { id: 18, name: "TVS Apache", category: "Street Bike", price: 400, rating: 3, available: false, distance: 4, location: "Ahmedabad", owner: "Manish Patel", condition: "Average", yearsUsed: 4 },
    { id: 19, name: "Honda CB Shine", category: "Commuter Bike", price: 300, rating: 4, available: true, distance: 6, location: "Jaipur", owner: "Vikram Mehta", condition: "Good", yearsUsed: 2 },
    { id: 20, name: "Kawasaki Ninja", category: "Superbike", price: 700, rating: 5, available: true, distance: 9, location: "Lucknow", owner: "Arjun Tiwari", condition: "New", yearsUsed: 1 }
  ];
  
const FilterPage = () => {
  const [sortBy, setSortBy] = useState("popularity");
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ availability: [], ratings: [], brands: [] });
  const itemsPerPage = 10;

  const handleCheckboxChange = (category, value) => {
    setFilters((prevFilters) => {
      const updatedCategory = prevFilters[category].includes(value)
        ? prevFilters[category].filter((item) => item !== value)
        : [...prevFilters[category], value];
      return { ...prevFilters, [category]: updatedCategory };
    });
  };

  let filteredRentals = rentals.filter((rental) => {
    if (filters.availability.length && !filters.availability.includes(rental.available)) {
      return false;
    }
    if (filters.ratings.length && !filters.ratings.includes(rental.rating)) {
      return false;
    }
    if (filters.brands.length && !filters.brands.includes(rental.name.split(" ")[0])) {
      return false;
    }
    return true;
  });

  const sortedRentals = [...filteredRentals].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "distance") return a.distance - b.distance;
    return b.rating - a.rating;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedRentals.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredRentals.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
    <MiniNavbar/>
    <div className="bg-red-100 min-h-screen p-4">
      <div className="flex">
        <aside className="w-1/6 bg-white p-4 shadow-md rounded-lg">
          <h3 className="font-bold mb-2 text-lg">Filters</h3>
          <div className="mb-4">
            <h4 className="font-semibold">Customer Ratings</h4>
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  onChange={() => handleCheckboxChange("ratings", rating)}
                />
                {rating}★ & above
              </label>
            ))}
          </div>
          <div className="mb-4">
            <h4 className="font-semibold">Availability</h4>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                onChange={() => handleCheckboxChange("availability", true)}
              />
              Available
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                onChange={() => handleCheckboxChange("availability", false)}
              />
              Unavailable
            </label>
          </div>
          <div>
            <h4 className="font-semibold">Bike Brand</h4>
            {["Yamaha", "Hero", "Pulsar", "Suzuki", "KTM"].map((brand) => (
              <label key={brand} className="flex items-center">
                <input
                  type="checkbox"
                  className="mr-2"
                  onChange={() => handleCheckboxChange("brands", brand)}
                />
                {brand}
              </label>
            ))}
          </div>
        </aside>
        <main className="flex-1 p-4 mt-0">
          <div className="breadcrumbs text-sm">
                <ul>
                  <li>
                    <a>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        class="h-4 w-4 stroke-current">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path>
                      </svg>
                      Home
                    </a>
                  </li>
                  <li>
                    <a>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        class="h-4 w-4 stroke-current">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path>
                      </svg>
                      Documents
                    </a>
                  </li>
                  <li>
                    <span className="inline-flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        class="h-4 w-4 stroke-current">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                      </svg>
                      Add Document
                    </span>
                  </li>
                </ul>
              </div>
          <div className="bg-white p-4 shadow-md  rounded-lg">
            <h2 className="text-lg font-semibold">Rental Listings</h2>
            <div className="text-sm text-gray-500">
              Showing {currentItems.length} of {filteredRentals.length} rentals
            </div>
            <div className="mt-2 flex space-x-4 text-sm text-blue-600">
              {["popularity", "price", "distance"].map((option) => (
                <span
                  key={option}
                  className={`cursor-pointer ${sortBy === option ? "border-b-2 border-blue-600" : ""}`}
                  onClick={() => setSortBy(option)}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-2 space-y-2"> 
            {currentItems.map((rental) => (
                <a href="/item" key={rental.id} className="block">
                <div className="bg-white p-4 shadow-md rounded-lg flex gap-4">
                    {/* Left: Image */}
                    <div className="w-1/5 flex justify-center items-center">
                    <img
                        src={"tractor-red.jpg"}  // Replace with actual images dynamically
                        alt={rental.name}
                        className="w-full h-auto rounded-lg"
                    />
                    </div>

                    {/* Middle: Rental Details */}
                    <div className="w-3/5 px-4">
                    <h3 className="text-lg font-semibold text-blue-600">{rental.name}</h3>
                    <div className="text-green-600 font-bold">⭐ {rental.rating} | {rental.distance} km away</div>
                    <ul className="text-gray-600 text-sm list-disc pl-4 mt-1">
                        <li>Category: {rental.category}</li>
                        <li>Condition: {rental.condition}</li>
                        <li>Owner: {rental.owner}</li>
                        <li>Location 📍: {rental.location}</li>
                        <li>Years Used: {rental.yearsUsed}</li>
                    </ul>
                    </div>

                    {/* Right: Price & Availability */}
                    <div className="w-1/5 text-right">
                    <div className={`text-sm font-semibold ${rental.available ? "text-green-600" : "text-red-600"}`}>
                        {rental.available ? "Available" : "Unavailable"}
                    </div>
                    <div className="text-green-600 font-bold text-xl">₹{rental.price} / day</div>
                    <div className="text-gray-500 text-sm">Free delivery | No security deposit</div>
                    </div>
                </div>
                </a>
            ))}
            </div>


          <div className="mt-4 flex justify-center space-x-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                className={`px-4 py-2 border rounded ${
                  currentPage === index + 1 ? "bg-blue-600 text-white" : "bg-white text-blue-600"
                }`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </main>
      </div>
    </div>
    </>
  );
};

export default FilterPage;