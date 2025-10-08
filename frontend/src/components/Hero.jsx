import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const carouselItems = [
  {
    image: "/nature.jpg",
    title: "We are professional",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    image: "/nature.jpg",
    title: "At vero eos et accusamus",
    text: "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.",
  },
  {
    image: "/nature.jpg",
    title: "Temporibus autem quibusdam",
    text: "Beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
  },
  {
    image: "/nature.jpg",
    title: "Nam libero tempore",
    text: "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
  },
  {
    image: "/nature.jpg",
    title: "Magnam aliquam quaerat",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideDuration = 3000; // 3 seconds

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? carouselItems.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === carouselItems.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, slideDuration);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full h-[400px] overflow-hidden"> {/* Reduced height */}
      {/* Carousel Slides */}
      <div className="relative w-full h-full">
        {carouselItems.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100 scale-100 translate-x-0" : "opacity-0 scale-95 translate-x-full"
            }`}
            style={{ backgroundImage: `url(${item.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <div className="flex flex-col items-center justify-center h-full text-center bg-opacity-50 p-8 text-white">
              <h2 className="text-4xl font-bold animate-fadeInDown mb-4">{item.title}</h2>
              <p className="text-lg animate-fadeInUp mb-6 max-w-xl">{item.text}</p>
              <a href="#featured-services" className="px-6 py-3 bg-blue-500 hover:bg-blue-700 rounded-full text-white transition animate-fadeInUp">
                Get Started
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button onClick={prevSlide} className="absolute top-1/2 left-5 transform -translate-y-1/2 bg-gray-800 p-3 rounded-full text-white hover:bg-gray-700">
        <ChevronLeft size={30} />
      </button>
      <button onClick={nextSlide} className="absolute top-1/2 right-5 transform -translate-y-1/2 bg-gray-800 p-3 rounded-full text-white hover:bg-gray-700">
        <ChevronRight size={30} />
      </button>

      {/* Progress Bar Navigation */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {carouselItems.map((_, index) => (
          <div key={index} className="relative w-8 h-2 bg-gray-400 rounded-full overflow-hidden">
            <div
              className={`absolute top-0 left-0 h-full bg-white transition-all ${index === currentIndex ? "w-full" : "w-0"}`}
              style={{ transitionDuration: `${slideDuration}ms` }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
}
