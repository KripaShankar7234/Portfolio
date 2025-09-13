import { motion } from "framer-motion";
import { GraduationCap, School, Award, BookOpen } from "lucide-react";

export default function Education() {
  const timeline = [
    {
      year: "2021",
      title: "District Topper – Indian Talent Olympiad",
      subtitle: "IMO & ISO (Class 9)",
      icon: <Award className="w-6 h-6 text-yellow-500" />,
    },
    {
      year: "2022",
      title: "District Topper – Hindustan Olympiad",
      subtitle: "Maths & Science (Class 10)",
      icon: <Award className="w-6 h-6 text-green-500" />,
    },
    {
      year: "2022",
      title: "Class 10th Completed",
      subtitle: "JD Inter College, Siddharth Nagar",
      icon: <School className="w-6 h-6 text-blue-500" />,
    },
    {
      year: "2024",
      title: "Class 12th Completed",
      subtitle: "Dhoopa Devi Inter College, Siddharth Nagar",
      icon: <School className="w-6 h-6 text-indigo-500" />,
    },
    {
      year: "Present",
      title: "Pursuing B.Tech (CSE)",
      subtitle: "Focused on MERN & Full Stack Development",
      icon: <GraduationCap className="w-6 h-6 text-purple-500" />,
    },
  ];

  return (
    <section id="education" className="w-full bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl px-6 py-16 mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-center text-gray-800 md:text-5xl"
        >
          🎓 Education Journey
        </motion.h1>

        {/* Timeline */}
        <div className="relative mt-12 space-y-12">
          <div className="absolute top-0 w-1 h-full transform rounded-full left-4 bg-gradient-to-b from-blue-500 to-purple-500 md:left-1/2 md:-translate-x-1/2"></div>

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-center gap-6 ${
                index % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* Connector */}
              <div className="absolute w-4 h-4 transform rounded-full shadow-md left-4 md:left-1/2 md:-translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-500"></div>

              {/* Card */}
              <div className="w-full p-6 transition bg-white border shadow-lg md:w-5/12 rounded-2xl hover:shadow-xl">
                <div className="flex items-center gap-4">
                  {item.icon}
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-gray-600">{item.subtitle}</p>
                    <span className="text-sm font-medium text-blue-600">{item.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
