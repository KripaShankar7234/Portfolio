import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiJavascript, SiMongodb, SiTailwindcss } from "react-icons/si";

const Projects = () => {
  const projects = [
    {
      title: "Portfolio Website",
      stack: ["React", "Tailwind CSS"],
      icon: <FaReact className="text-4xl text-blue-500" />,
      description: "A personal portfolio showcasing my skills, projects, and experience.",
    },
    {
      title: "Ecommerce Website",
      stack: ["JavaScript", "HTML5", "CSS3"],
      icon: <SiJavascript className="text-4xl text-yellow-500" />,
      description: "A responsive ecommerce site with product listings, cart, and checkout.",
    },
    {
      title: "Recipe Generator",
      stack: ["React", "Tailwind CSS"],
      icon: <SiTailwindcss className="text-4xl text-cyan-500" />,
      description: "An AI-powered recipe generator that suggests meals based on ingredients.",
    },
    {
      title: "Twitter Clone",
      stack: ["MERN Stack"],
      icon: <FaNodeJs className="text-4xl text-green-600" />,
      description: "A full-stack clone of Twitter with authentication, posts, likes, and comments.",
    },
  ];

  const [active, setActive] = useState("All");

  const categories = ["All", "Frontend", "Fullstack"];

  const filteredProjects =
    active === "All"
      ? projects
      : active === "Frontend"
      ? projects.filter((p) => p.stack.includes("React") || p.stack.includes("JavaScript"))
      : projects.filter((p) => p.stack.includes("MERN Stack"));

  return (
    <section className="relative py-20 bg-gradient-to-b from-white via-gray-50 to-gray-100">
      <div className="max-w-6xl px-6 mx-auto text-center">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-gray-800"
        >
          My <span className="text-indigo-600">Projects</span>
        </motion.h1>
        <p className="max-w-2xl mx-auto mt-4 text-gray-600">
          A collection of frontend and fullstack projects I have built.
        </p>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                active === cat
                  ? "bg-indigo-500 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-8 mt-12 sm:grid-cols-2 md:grid-cols-3"
        >
          {filteredProjects.map((proj, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="relative p-6 transition bg-white border shadow-md group rounded-2xl hover:shadow-xl hover:shadow-indigo-200"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 transition duration-500 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-100 via-purple-100 to-transparent rounded-2xl"></div>

              <div className="relative flex flex-col items-center">
                <span className="mb-4">{proj.icon}</span>
                <h3 className="text-xl font-semibold text-gray-800">{proj.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{proj.description}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-3">
                  {proj.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium text-indigo-600 bg-indigo-100 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Glow */}
      <div className="absolute rounded-full top-20 left-20 w-72 h-72 bg-indigo-200/50 blur-3xl"></div>
      <div className="absolute rounded-full bottom-20 right-20 w-96 h-96 bg-purple-200/40 blur-3xl"></div>
    </section>
  );
};

export default Projects;
