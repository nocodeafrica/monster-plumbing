
"use client";

import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <div className="bg-white">
      <div className="container mx-auto py-20">
        <h1 className="text-4xl font-bold font-serif text-center mb-12">
          Contact Us
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold font-serif mb-4">
              Get in Touch
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block font-bold mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="w-full border border-gray-300 p-2 rounded"
                  onChange={handleChange}
                  value={formData.name}
                />
              </div>
              <div>
                <label htmlFor="email" className="block font-bold mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="w-full border border-gray-300 p-2 rounded"
                  onChange={handleChange}
                  value={formData.email}
                />
              </div>
              <div>
                <label htmlFor="phone" className="block font-bold mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  className="w-full border border-gray-300 p-2 rounded"
                  onChange={handleChange}
                  value={formData.phone}
                />
              </div>
              <div>
                <label htmlFor="message" className="block font-bold mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={5}
                  className="w-full border border-gray-300 p-2 rounded"
                  onChange={handleChange}
                  value={formData.message}
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-[#f59e0b] text-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90"
              >
                Send Message
              </button>
            </form>
          </div>
          <div>
            <h2 className="text-2xl font-bold font-serif mb-4">
              Contact Details
            </h2>
            <ul className="space-y-4">
              <li>
                <h3 className="font-bold">Phone</h3>
                <p>0861 666 783</p>
              </li>
              <li>
                <h3 className="font-bold">Emergency</h3>
                <p>082 415 9870</p>
              </li>
              <li>
                <h3 className="font-bold">Email</h3>
                <p>info@monsterplumbing.co.za</p>
              </li>
              <li>
                <h3 className="font-bold">Address</h3>
                <p>
                  Unit 5, Gamib Park, 41 Stella Rd, Montague Gardens, Cape Town,
                  7441
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
