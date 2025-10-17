import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Home from "./Home";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Contact from "./Contact";
import Navbar from "./Navbar"


export default function App() {
return (
<Router>
<div className="font-sans relative overflow-hidden">
{/* Animated Background */}
<div className="fixed inset-0 -z-10">
<motion.div
className="absolute w-[200%] h-[200%] bg-gradient-to-r from-green-900 via-gray-900 to-black"
animate={{ x: [0, -200, 0], y: [0, -200, 0] }}
transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
/>
</div>


<Navbar />


<div className="pt-20">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/education" element={<Education />} />
<Route path="/skills" element={<Skills />} />
<Route path="/experience" element={<Experience />} />
<Route path="/projects" element={<Projects />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</div>
</div>
</Router>
);
}