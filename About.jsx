import React from "react";
import { motion } from "framer-motion";

const particles = Array.from({ length: 12 }); // number of floating particles

export default function About() {
  return (
    <section className="relative py-16 text-center text-gray-200 overflow-hidden">
      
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

      {/* 🔹 Floating Particles */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/10"
          style={{
            width: Math.random() * 30 + 10,
            height: Math.random() * 30 + 10,
            top: Math.random() * 100 + "vh",
            left: Math.random() * 100 + "vw",
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: Math.random() * 12 + 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* 🔹 Text Content */}
      <motion.div
        className="relative z-10 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
        <p className="text-lg md:text-xl ">
          MBA graduate with strong foundation in business analytics and a passion for
          web development. Basic knowledge in JavaScript, HTML, and CSS, with
          interest in building responsive user interfaces. Eager to leverage my
          analytical skills and technical expertise to contribute to innovative
          frontend solutions, enhancing user experience and driving business growth.
        </p>
      </motion.div>
    </section>
  );
}
