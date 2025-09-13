import React from "react";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="relative min-h-screen text-gray-900 bg-gradient-to-br from-gray-100 via-white to-gray-100">
      <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 sm:px-8 z-10">
        
        {/* Name + Role */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-center"
        >
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Hi, I’m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-600">
              Kripa Shankar Yadav
            </span>
          </h1>

          <TypeAnimation
            sequence={[
              "MERN Stack Developer",
              2000,
              "Frontend Specialist",
              2000,
              "Backend Engineer",
              2000,
              "UI/UX Enthusiast",
              2000,
            ]}
            wrapper="span"
            cursor={true}
            repeat={Infinity}
            className="block mt-2 text-xl font-medium text-gray-600"
          />

          <p className="max-w-2xl mx-auto mt-6 text-lg leading-relaxed text-gray-500">
            I build <span className="font-semibold text-gray-800">modern</span>,{" "}
            <span className="font-semibold text-gray-800">scalable</span>, and{" "}
            <span className="font-semibold text-gray-800">user-focused</span>{" "}
            web applications with attention to detail and elegant design.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mt-10"
        >
          <Link
            to="projects"
            className="px-8 py-3.5 bg-gray-900 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            View My Work →
          </Link>
          <Link
            to="contact"
            className="px-8 py-3.5 bg-white text-gray-800 border border-gray-200 rounded-lg font-medium shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            Contact Me
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
