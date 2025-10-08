import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaQuoteLeft, FaQuoteRight, FaStar } from "react-icons/fa";

const testimonials = [
  {
    img: "assets/img/testimonial-1.jpg",
    name: "Saul Goodman",
    title: "CEO & Founder",
    quote: "Exceptional service! I am truly impressed with the quality and professionalism. Would recommend it to everyone!",
    rating: 5
  },
  {
    img: "assets/img/testimonial-2.jpg",
    name: "Sara Wilsson",
    title: "Designer",
    quote: "This platform has transformed my work process! It’s user-friendly, efficient, and exactly what I needed.",
    rating: 4
  },
  {
    img: "assets/img/testimonial-3.jpg",
    name: "Jena Karlis",
    title: "Store Owner",
    quote: "A truly innovative solution that exceeded my expectations. The best business decision I’ve made!",
    rating: 5
  },
  {
    img: "assets/img/testimonial-4.jpg",
    name: "Matt Brandon",
    title: "Freelancer",
    quote: "The level of detail and efficiency in this service is outstanding. I feel more productive and satisfied!",
    rating: 4
  },
  {
    img: "assets/img/testimonial-5.jpg",
    name: "John Larson",
    title: "Entrepreneur",
    quote: "I love the seamless experience! The design, usability, and customer service are top-notch. Highly recommended!",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="relative py-16 bg-transparent">
      <div className="container mx-auto px-6 text-center" data-aos="fade-up">
        <h3 className="text-4xl font-bold text-gray-900 mb-12">What Our Clients Say</h3>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{
            clickable: true,
            el: '.custom-pagination',
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          className="max-w-3xl mx-auto"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="flex justify-center">
              <div className="relative bg-white/20 backdrop-blur-lg border border-gray-200 shadow-xl rounded-3xl p-8 max-w-lg text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div className="absolute top-4 left-4 text-purple-400 text-3xl opacity-60">
                  <FaQuoteLeft />
                </div>
                <p className="text-gray-700 font-medium italic text-lg leading-relaxed px-4">
                  {testimonial.quote}
                </p>
                <div className="absolute bottom-4 right-4 text-purple-400 text-3xl opacity-60">
                  <FaQuoteRight />
                </div>
                <div className="mt-6">
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className="w-24 h-24 rounded-full mx-auto border-4 border-purple-300 shadow-md"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mt-3">
                    {testimonial.name}
                  </h3>
                  <h4 className="text-gray-500 text-sm">{testimonial.title}</h4>

                  {/* Star Rating */}
                  <div className="flex justify-center mt-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-yellow-400 text-lg ${
                          i < testimonial.rating ? "opacity-100" : "opacity-30"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Pagination Dots - Outside the SwiperSlide */}
          <div className="custom-pagination mt-8 flex justify-center space-x-2"></div>
        </Swiper>
      </div>

      {/* Add Tailwind CSS styles for dots */}
      <style>
        {`
          .swiper-pagination-bullet {
            width: 12px;
            height: 12px;
            background-color: #6b46c1; /* Purple color */
            opacity: 0.6;
            transition: opacity 0.3s, transform 0.3s;
          }
          .swiper-pagination-bullet-active {
            opacity: 1;
            transform: scale(1.3);
          }
        `}
      </style>
    </section>
  );
};

export default Testimonials;