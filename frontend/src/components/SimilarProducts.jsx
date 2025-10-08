import { useState, useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { toast } from "react-hot-toast";

const products = [
  {
    id: 1,
    name: "Suzuki 9S",
    price: "Per Day : $59.99",
    rating: 4,
    reviews: 2,
    img1: "tractor-red.jpg",
    img2: "tractor-red.jpg",
    location: "New York, USA",
    costPerDay: "$5/day",
    owner: "John Doe",
  },
  {
    id: 2,
    name: "HeroHonda",
    price: "Per Day : $49.99",
    rating: 3,
    reviews: 3,
    img1: "tractor-red.jpg",
    img2: "tractor-red.jpg",
    location: "Los Angeles, USA",
    costPerDay: "$4/day",
    owner: "Emma Smith",
  },
  {
    id: 3,
    name: "KTM 200",
    price: "Per Day : $69.99",
    rating: 5,
    reviews: 5,
    img1: "tractor-red.jpg",
    img2: "tractor-red.jpg",
    location: "Chicago, USA",
    costPerDay: "$6/day",
    owner: "David Johnson",
  },
  {
    id: 4,
    name: "Pulsar NS",
    price: " Per Day : $29.99",
    rating: 4,
    reviews: 4,
    img1: "tractor-red.jpg",
    img2: "tractor-red.jpg",
    location: "San Francisco, USA",
    costPerDay: "$3/day",
    owner: "Sophia Martinez",
  },
];

const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [cartAdded, setCartAdded] = useState(false);

  const toggleWishlist = () => {
    setWishlisted(!wishlisted);
    toast.success(wishlisted ? "Removed from Wishlist" : "Added to Wishlist");
  };

  const toggleCart = () => {
    setCartAdded(!cartAdded);
    toast.success(cartAdded ? "Removed from Cart" : "Added to Cart");
  };

  return (
    <div
      className="min-w-[50%] sm:min-w-[50%] md:min-w-[33.3%] lg:min-w-[25%] p-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className=" shadow-grey-2xl hover:shadow-2xl border-gray-300 p-4 sm:min-w-50% text-center transition-all duration-300 relative">
        {/* Wishlist & Cart Buttons (Top-Right, Aligned in a Column) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button onClick={toggleWishlist} className="text-gray-500 hover:text-red-500">
            <FaHeart size={22} className={wishlisted ? "text-red-500" : "text-gray-400"} />
          </button>
          <button onClick={toggleCart} className="text-gray-500 hover:text-green-500">
            <FaShoppingCart size={22} className={cartAdded ? "text-green-500" : "text-gray-400"} />
          </button>
        </div>
        <a href="/item">
        <img
          src={hovered ? product.img2 : product.img1}
          alt={product.name}
          className="w-full h-auto transition-opacity duration-500"
        />
        <h3 className="text-lg font-semibold capitalize mt-2 ">{product.name}</h3>
        <div className="text-xl font-medium">{product.price}</div>

        {/* Rental Information */}
        <div className="text-gray-600 mt-2">
          <p className="text-sm">📍 {product.location}</p>
          <p className="text-sm">💰 {product.costPerDay}</p>
          <p className="text-sm">👤 Owner: {product.owner}</p>
        </div>
        </a>

        {/* Ratings */}
        <ul className="flex justify-center mt-2 space-x-1 text-yellow-400">
          {[...Array(5)].map((_, index) => (
            <li key={index} className={index < product.rating ? "text-yellow-400" : "text-gray-400"}>
              <FaStar />
            </li>
          ))}
          <li className="text-black">({product.reviews})</li>
        </ul>
      </div>
    </div>
  );
};

const SimilarProducts = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      <h1 className="text-2xl font-bold text-left my-4 px-2">Similar Products</h1>
      <div className="flex items-center">
        <button
          onClick={scrollLeft}
          className="absolute left-0 z-10 p-2 bg-gray-200 rounded-full shadow-md"
        >
          <FaChevronLeft size={24} />
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto no-scrollbar gap-1 scroll-smooth"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-0 z-10 p-2 bg-gray-200 rounded-full shadow-md"
        >
          <FaChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default SimilarProducts;
