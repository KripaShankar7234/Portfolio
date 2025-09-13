import { motion } from "framer-motion";
import { Code2, Rocket, Trophy, Lightbulb, Mic, Gamepad2 } from "lucide-react";

export default function Aboutt() {
  return (
    <section id="about" className="px-6 py-20 bg-gradient-to-b from-gray-900 via-gray-800 to-black">
      <div className="flex flex-col-reverse items-center gap-16 mx-auto max-w-7xl md:flex-row">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center md:w-1/2 md:text-left"
        >
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Hi, I'm{" "}
            <span className="text-transparent bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text">
              KRIPA SHANKAR YADAV
            </span>
          </h1>
          <h2 className="mt-3 text-2xl font-semibold text-indigo-300">
            Web Designer & Full Stack Developer
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-gray-300">
            I’m a passionate <span className="font-semibold text-indigo-400">MERN Stack Developer</span> 
            and creative designer who loves building interactive and scalable digital experiences. 
            I thrive on solving problems, learning new technologies, and designing clean, 
            user-friendly solutions.
          </p>

          {/* Quick Info Grid */}
          <div className="grid gap-6 mt-10 sm:grid-cols-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-5 transition border border-gray-700 shadow-md bg-gray-800/50 backdrop-blur rounded-2xl hover:shadow-indigo-500/20"
            >
              <h3 className="flex items-center gap-2 mb-2 text-lg font-bold text-white">
                <Code2 className="w-5 h-5 text-indigo-400" /> Skills
              </h3>
              <p className="text-sm text-gray-300">
                React, Node.js, Express, MongoDB, Tailwind CSS
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-5 transition border border-gray-700 shadow-md bg-gray-800/50 backdrop-blur rounded-2xl hover:shadow-indigo-500/20"
            >
              <h3 className="flex items-center gap-2 mb-2 text-lg font-bold text-white">
                <Lightbulb className="w-5 h-5 text-yellow-400" /> Strengths
              </h3>
              <p className="text-sm text-gray-300">
                Problem-solving, Leadership, Creativity, Communication
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-5 transition border border-gray-700 shadow-md bg-gray-800/50 backdrop-blur rounded-2xl hover:shadow-indigo-500/20"
            >
              <h3 className="flex items-center gap-2 mb-2 text-lg font-bold text-white">
                <Mic className="w-5 h-5 text-pink-400" /> Interests
              </h3>
              <p className="text-sm text-gray-300">
                Web Development, Public Speaking, Digital Marketing, Chess
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-5 transition border border-gray-700 shadow-md bg-gray-800/50 backdrop-blur rounded-2xl hover:shadow-indigo-500/20"
            >
              <h3 className="flex items-center gap-2 mb-2 text-lg font-bold text-white">
                <Rocket className="w-5 h-5 text-purple-400" /> Goal
              </h3>
              <p className="text-sm text-gray-300">
                To become a professional software engineer and build impactful tech solutions.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center md:w-1/2"
        >
          <div className="relative">
            {/* Profile Image with Glow */}
            <div className="relative w-64 h-64 overflow-hidden border-4 border-indigo-500 rounded-full shadow-2xl sm:w-80 sm:h-80 group">
              <img
                src="/image.jpeg"
                alt="image"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Glow effect behind profile */}
            <div className="absolute inset-0 w-64 h-64 rounded-full sm:w-80 sm:h-80 bg-indigo-500/30 blur-3xl animate-pulse -z-10"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
