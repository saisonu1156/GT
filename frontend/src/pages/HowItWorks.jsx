import { useState } from "react";
import { FaCheckCircle, FaPlus, FaMinus } from "react-icons/fa";
import Testimonials from "../components/Testimonials";

const HowItWorks = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    { question: "How do I rent an item?", answer: "Simply browse, select a rental duration, and complete the payment to rent an item." },
    { question: "How do I list an item for rent?", answer: "Create an account, upload item details, and start receiving rental requests." },
    { question: "Is payment secure?", answer: "Yes, we use encrypted payment gateways for secure transactions." },
    { question: "What happens if an item is damaged?", answer: "There is an insurance policy in place to protect both renters and owners." }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6 lg:p-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-800">How Renting & Listing Works?</h1>
        <p className="text-gray-600 mt-2">Easily rent or list your items in just a few steps. Hassle-free, secure, and convenient!</p>
        <div className="mt-6 flex justify-center gap-4">
        <a href="/"><button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700">Start Renting</button></a>
        <a href="/listyours"><button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700">List an Item</button></a>
        </div>
      </div>

      {/* Step-by-Step Process */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-semibold text-blue-800 mb-4">For Renters</h2>
          {['Browse & Choose', 'Select Rental Duration', 'Confirm & Pay', 'Receive & Use', 'Return & Review'].map((step, index) => (
            <div key={index} className="flex items-center gap-3 mb-3">
              <FaCheckCircle className="text-green-500" />
              <span className="text-gray-700 font-medium">{step}</span>
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-blue-800 mb-4">For Lenders</h2>
          {['Create an Account', 'List Your Item', 'Approve Rental Requests', 'Deliver the Item', 'Earn Money'].map((step, index) => (
            <div key={index} className="flex items-center gap-3 mb-3">
              <FaCheckCircle className="text-green-500" />
              <span className="text-gray-700 font-medium">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-blue-800 mb-6">Why Choose Us?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {["Secure Payments", "Verified Listings", "Easy Returns", "24/7 Support"].map((benefit, index) => (
            <div key={index} className="p-6 bg-white rounded-lg shadow-lg text-gray-700 font-medium">
              {benefit}
            </div>
          ))}
        </div>
      </div>

      <Testimonials/>

     {/* FAQ Section */}
<div className="max-w-3xl mx-auto mb-16">
  <h2 className="text-3xl font-bold text-blue-800 text-center mb-6">FAQs</h2>
  <div className="space-y-4">
    {faqs.map((faq, index) => (
      <div
        key={index}
        className="bg-white p-4 rounded-lg shadow-md cursor-pointer transition-all duration-300 ease-in-out"
        onClick={() => toggleFAQ(index)}
      >
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-800">{faq.question}</span>
          {openFAQ === index ? (
            <FaMinus className="text-blue-600 transition-transform duration-300 ease-in-out transform rotate-180" />
          ) : (
            <FaPlus className="text-blue-600 transition-transform duration-300 ease-in-out" />
          )}
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            openFAQ === index ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-gray-600">{faq.answer}</p>
        </div>
      </div>
    ))}
  </div>
</div>


      {/* Final Call-to-Action */}
      <div className="text-center mt-12">
        <h2 className="text-3xl font-bold text-blue-800">Ready to Get Started?</h2>
        <div className="mt-6 flex justify-center gap-4">
          <a href="/"><button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700">Start Renting</button></a>
          <a href="/listyours"><button className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700">List an Item</button></a>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
