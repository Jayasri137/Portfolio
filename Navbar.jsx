import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";


export default function Navbar() {
return (
<nav className="fixed top-0 w-full bg-gray-950 text-white shadow z-50">
<ul className="flex justify-center space-x-6 py-4">
<li><Link to="/">Home</Link></li>
<li><Link to="/About">About</Link></li>
<li><Link to="/Education">Education</Link></li>
<li><Link to="/Skills">Skills</Link></li>
<li><Link to="/Experience">Experience</Link></li>
<li><Link to="/Projects">Projects</Link></li>
<li><Link to="/Contact">Contact</Link></li>
</ul>
</nav>
);
}
