import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    degree: "Master of Business Administration",
    college: "Builders Engineering College, Kangeyam",
    cgpa: "8.3 (2022 - 2024)",
  },
  {
    degree: "Bachelor of Computer Science",
    college: "Nirmala College for Women, Coimbatore",
    cgpa: "7.7 (2019 - 2022)",
  },
];

export default function Education() {
  return (
    <section className="relative py-16 text-gray-200 overflow-hidden">
      
      {/* 🔹 Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ backgroundPosition: "0% 50%" }}
        animate={{ backgroundPosition: "100% 50%" }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
        style={{
          background: "linear-gradient(270deg, #0f172a, #1e293b, #334155, #0f172a)",
          backgroundSize: "600% 600%",
        }}
      />

      <h2 className="text-3xl font-bold text-center mb-12 relative z-10">
        Education
      </h2>

      <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2 relative z-10">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            className="bg-gray-900/80 backdrop-blur-md shadow-lg p-6 rounded-xl border border-gray-700 cursor-pointer"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(99,102,241,0.6)" }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <h3 className="font-semibold text-lg md:text-xl text-indigo-400 mb-2">
              {edu.degree}
            </h3>
            <p className="text-gray-300">{edu.college}</p>
            <p className="text-sm text-gray-400 mt-1">CGPA: {edu.cgpa}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
