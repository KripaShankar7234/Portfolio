import React, { useState } from "react";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";
import { motion } from "framer-motion";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(
        "http://localhost:3000/whatsapp/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message }),
        }
      );

      const data = await res.json(); 
      console.log(data);
      
      setResponse(data.message || "Message sent successfully!");
    } catch (err) {
      setResponse("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen px-6 py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 lg:px-16"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute rounded-full top-20 left-20 w-72 h-72 bg-blue-200/30 blur-3xl"></div>
        <div className="absolute rounded-full bottom-20 right-20 w-72 h-72 bg-indigo-200/40 blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Let’s Connect ✨
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Interested in working together or just want to say hi?  
            Drop me a message, I’d love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            <div className="p-8 bg-white border border-gray-100 shadow-xl rounded-3xl backdrop-blur-sm">
              <h3 className="mb-6 text-xl font-semibold text-gray-800">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <FiMapPin className="w-6 h-6 text-blue-600" />
                  <span className="text-gray-700">
                    Alambagh, Lucknow, Uttar Pradesh 226005
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <FiPhone className="w-6 h-6 text-blue-600" />
                  <span className="text-gray-700">+91 72340 81047</span>
                </div>
                <div className="flex items-center gap-4">
                  <FiMail className="w-6 h-6 text-blue-600" />
                  <span className="text-gray-700">kripayadav2021@gmail.com</span>
                </div>
              </div>

              <div className="flex gap-6 mt-8">
                <a
                  href="https://www.linkedin.com/in/kripa-shankar-yadav72/"
                  target="_blank"
                  className="p-3 text-white transition bg-blue-600 rounded-full hover:bg-blue-700"
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/KripaShankar7234/"
                  target="_blank"
                  className="p-3 text-white transition bg-gray-800 rounded-full hover:bg-black"
                >
                  <FiGithub className="w-5 h-5" />
                </a>
                <a
                  href="mailto:kripayadav2021@gmail.com"
                  className="p-3 text-white transition bg-red-500 rounded-full hover:bg-red-600"
                >
                  <FiMail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="p-8 bg-white border border-gray-100 shadow-xl rounded-3xl backdrop-blur-sm"
          >
            <h3 className="mb-6 text-xl font-semibold text-gray-800">
              Send me a message
            </h3>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                required
              />
              <textarea
                placeholder="Your Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full h-32 px-4 py-3 border outline-none rounded-xl focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center w-full gap-2 py-3 mt-6 text-white transition bg-blue-600 rounded-xl hover:bg-blue-700"
            >
              {isLoading ? "Sending..." : "Send Message"}
              <FiSend />
            </button>

            {response && (
              <p className="mt-4 text-sm text-center text-gray-600">{response}</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
