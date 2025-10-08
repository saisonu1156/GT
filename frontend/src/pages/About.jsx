import React from "react";
import AboutPage from "./AboutPage";
import Testimonials from "../components/Testimonials";

const About = () => {
  return (<>
    <section className="about-section py-20 relative bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap md:flex-nowrap items-center">
          {/* Content Column */}
          <div className="content-column w-full md:w-1/2 mb-8 md:mb-0 text-center md:text-left">
            <div className="inner-column">
              <div className="sec-title mb-6">
               <div className="title text-red-300 text-6xl font-bold mb-3">
                  About Us
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                Your Trusted Partner for  <br /> Renting & Leasing
                </h2>
              </div>
              <div className="text text-gray-600 text-sm sm:text-base leading-7 mb-6">
              Welcome to our rental platform! We connect people who need items temporarily 
  with those who want to earn by renting out their belongings. From vehicles 
  and electronic gadgets to farming tools and construction equipment, our 
  platform offers a wide range of categories to serve your everyday needs. 
  Renting has never been easier, more secure, or more affordable!
              </div>
              <div className="email mb-6 text-base sm:text-lg font-bold">
                Request Quote:{" "}
                <span className="text-red-300">support@rentalplatform.com</span>
              </div>
              <a
                href="about.html"
                className="theme-btn btn-style-three inline-block px-6 py-2 sm:px-8 sm:py-3 bg-white text-red-300 border-2 border-red-500 font-bold hover:bg-red-300 hover:text-white transition duration-300 shadow-md"
              >
                Read More
              </a>
            </div>
          </div>

          {/* Image Column */}
          <div className="image-column w-full md:w-1/2 relative">
            <div className="inner-column relative flex justify-center">
              <div className="image relative w-full max-w-md sm:max-w-lg">
                <img
                  src="https://i.ibb.co/vQbkKj7/about.jpg"
                  alt="Interior Design"
                  className="rounded-lg shadow-lg w-full"
                />
                <div className="overlay-box absolute left-5 sm:left-10 bottom-5 sm:bottom-10 bg-transparent p-4 sm:p-6 flex items-center gap-4">
                  {/* Number "5" with Border */}
                  <div className="number-box border border-black bg-white p-4 sm:p-6 flex items-center justify-center">
                    <div className="number text-yellow-600 text-4xl sm:text-6xl font-extrabold">
                      5
                    </div>
                  </div>

                  {/* Text: Years Experience Working (No Border) */}
                  <div className="year-box text-sm sm:text-lg font-bold">
                    <span>Years</span> <br />
                    <span>Experience</span> <br />
                    <span>Working</span>
                  </div>
                </div>

                {/* Decorative Pattern */}
                <div
                  className="pattern absolute left-[-15px] sm:left-[-20px] bottom-[-15px] sm:bottom-[-20px] w-20 sm:w-28 h-20 sm:h-28 bg-no-repeat bg-cover z-[-1]"
                  style={{
                    backgroundImage: "url('https://i.ibb.co/DKn55Qz/pattern-1.jpg')",
                  }}
                ></div>
              </div>

              {/* Border behind the image */}
              <div
                className="border-2 border-yellow-600 absolute -top-10 sm:-top-15 left-2 sm:left-10 right-2 sm:right-15 bottom-2 sm:bottom-15 z-[-1]"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <AboutPage/>
    {/* <Testimonials/> */}
    </>
  );
};

export default About;
