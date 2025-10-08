import { useState } from "react";
import { FaUpload } from "react-icons/fa";
import { IoMdCloseCircle } from "react-icons/io";

const Listings = () => {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    condition: "",
    pricePerHour: "",
    pricePerDay: "",
    location: "",
    description: "",
    deposit: "",
    images: [],
  });

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (formData.images.length + files.length <= 8) {
      setFormData({ ...formData, images: [...formData.images, ...files] });
    }
  };

  const removeImage = (index) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index),
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-2xl rounded-2xl">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">List Your Item for Rent</h2>
      
      <form className="grid grid-cols-2 gap-6">
        {[
          { label: "Item Name", name: "itemName", type: "text" },
          { label: "Category", name: "category", type: "text" },
          { label: "Condition", name: "condition", type: "text" },
          { label: "Price per Hour ($)", name: "pricePerHour", type: "number" },
          { label: "Price per Day ($)", name: "pricePerDay", type: "number" },
          { label: "Location", name: "location", type: "text" },
          { label: "Deposit Amount ($)", name: "deposit", type: "number" },
        ].map((field, index) => (
          <div key={index} className="relative group">
            <input
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              className="w-full p-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200"
              required
            />
            <label className="absolute left-4 top-4 text-gray-500 bg-white px-1 group-focus-within:top-[-12px] group-focus-within:text-sm group-focus-within:text-blue-600 transition-all pointer-events-none">
              {field.label}
            </label>
          </div>
        ))}
        
        {/* Description */}
        <div className="col-span-2 relative group">
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200"
            rows="4"
            required
          ></textarea>
          <label className="absolute left-4 top-4 text-gray-500 bg-white px-1 group-focus-within:top-[-12px] group-focus-within:text-sm group-focus-within:text-blue-600 transition-all pointer-events-none">
            Description
          </label>
        </div>

        {/* Image Upload */}
        <div className="col-span-2">
          <label className="block text-gray-700 font-semibold mb-3">Upload Images (Max 8)</label>
          <div className="flex items-center justify-center w-full p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 transition duration-200">
            <label className="cursor-pointer flex flex-col items-center">
              <FaUpload className="text-3xl text-gray-500 mb-2" />
              <span className="text-gray-600 font-medium">Click to upload or drag and drop</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-4">
            {formData.images.map((img, index) => (
              <div key={index} className="relative">
                <img
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  className="w-full h-32 object-cover rounded-lg shadow-sm"
                />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition duration-200"
                >
                  <IoMdCloseCircle className="text-lg" />
                </button>
              </div>
            ))}
          </div>
        </div>
      
        {/* Submit Button */}
        <div className="col-span-2 flex justify-center mt-8">
          <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition duration-300 shadow-lg hover:shadow-xl">
            Publish Listing
          </button>
        </div>
      </form>
    </div>
  );
};

export default Listings;