import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2 } from "lucide-react";

export default function Experience() {
  const jobRol = [
    {
      role: "Web Developer Intern",
      company: "Hanumant Technology",
      period: "2024 – Present",
      description:
        "Contributed to real-world MERN stack projects. Focused on performance optimization, responsive UI, and team collaboration to deliver scalable applications.",
    },
    {
      role: "Frontend Developer (Projects)",
      company: "Self-Learning & Freelance",
      period: "2023 – 2024",
      description:
        "Created projects like Recipe Generator & Ecommerce Website using React and JavaScript. Practiced clean UI, accessibility, and interactive design patterns.",
    },
    {
      role: "Digital Marketing Intern",
      company: "Internshala Trainings",
      period: "2022",
      description:
        "Completed training in Digital Marketing. Gained experience in SEO, social media growth, and content strategy for impactful digital campaigns.",
    },
  ];

  return (
    <section
      id="experience"
      className="relative px-6 py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-black"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-center text-white"
        >
          My <span className="text-indigo-400">Experience</span>
        </motion.h2>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-center text-gray-400">
          A journey of learning, building, and contributing through real-world projects and internships.
        </p>

        {/* Experience Cards */}
        <div className="grid gap-10 mt-20 md:grid-cols-2 lg:grid-cols-3">
          {jobRol.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.04 }}
              className="relative p-8 overflow-hidden transition border shadow-lg group rounded-3xl bg-white/5 backdrop-blur-lg border-white/10 hover:shadow-2xl hover:shadow-indigo-500/20"
            >
              {/* Gradient spotlight hover */}
              <div className="absolute inset-0 transition duration-500 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-transparent"></div>

              {/* Icon */}
              <div className="flex items-center justify-center mb-6 text-white shadow-lg w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600">
                <Briefcase className="w-7 h-7" />
              </div>

              {/* Role */}
              <h3 className="mb-2 text-2xl font-bold text-white">{exp.role}</h3>

              {/* Company & Period */}
              <div className="flex items-center justify-between mb-4 text-sm">
                <span className="flex items-center gap-2 text-indigo-300">
                  <Building2 className="w-4 h-4" /> {exp.company}
                </span>
                <span className="flex items-center gap-2 px-3 py-1 text-gray-400 rounded-full bg-white/10">
                  <Calendar className="w-4 h-4" /> {exp.period}
                </span>
              </div>

              {/* Description */}
              <p className="leading-relaxed text-gray-300">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Glow effects in background */}
      <div className="absolute rounded-full top-20 left-20 w-72 h-72 bg-indigo-500/20 blur-3xl"></div>
      <div className="absolute rounded-full bottom-20 right-20 w-96 h-96 bg-purple-500/10 blur-3xl"></div>
    </section>
  );
}
