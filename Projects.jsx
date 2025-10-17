import React from "react";
import { motion } from "framer-motion";

export default function Projects() {
return (
<section className="py-16 text-gray-200">
<h2 className="text-3xl font-bold text-center mb-8">Projects</h2>
<motion.div
className="max-w-3xl mx-auto bg-gray-800 shadow p-6 rounded"
whileHover={{ scale: 1.02 }}
>
<h3 className="font-semibold">Teachers Feedback Management System - Java</h3>
<p className="mt-2">
Online feedback system that allows students to provide ratings about
teachers based on teaching quality.
</p>
</motion.div>
</section>
);
}