import { useState } from 'react';
import "./contact.css"
function Contact() {
  // State for form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission (placeholder for now)
  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    // Reset form after submission
    setFormData({ name: '', email: '', message: '' });
    // Add backend API call or other logic here
  };

  return (
    <section id="contact" className="py-16 w-full lg:w-[25rem] md:w-[20rem] flex justify-center items-center min-h-screen align-center lg:mx-0  bg-black">
      <div className="container mx-auto px-10 max-w-7xl w-full">
        <h2 className="text-3xl font-bold text-center  mb-6 text-white">Get in Touch</h2>
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 justify-items-center lg:max-w-5xl lg:mx-auto  md:w-[70rem] contact__container ">
          {/* Contact Form */}
          <div className="bg-gray-500 rounded-lg shadow-lg shadow-gray-100 p-6 w-full max-w-2xl contact__form">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Send a Message</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-medium mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your Email"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 font-medium mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Send Message
              </button>
            </div>
          </div>
          {/* Contact Information */}
          <div className="bg-gray-500 rounded-lg shadow-lg shadow-gray-100 p-6 w-full max-w-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Contact Information</h3>
            <ul className="space-y-3 text-gray-700">
              <li>
                <span className="font-medium">Email:</span>{' '}
                <a href="mailto:elarionremon2023@outlook.com" className="text-blue-500 hover:underline">
                  elarionremon2023@outlook.com
                </a>
              </li>
              <li>
                <span className="font-medium">Phone:</span>{' '}
                <a href="tel:+201285964800" className="text-blue-500 hover:underline">
                  01285964800
                </a>
              </li>
              <li>
                <span className="font-medium">Address:</span> 123 Elarion St, Tech City, TC 12345
              </li>
              <li>
                <span className="font-medium">Social:</span>{' '}
                <a href="#" className="text-blue-500 hover:underline">
                  Twitter
                </a>
                ,{' '}
                <a href="#" className="text-blue-500 hover:underline">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

