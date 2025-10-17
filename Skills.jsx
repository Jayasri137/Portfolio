import React from "react";
import { motion } from "framer-motion";

export default function Skills() {
const skills = ["HTML", "CSS", "JavaScript", "React.js", "SQL", "Git"];
const languages = ["English", "Tamil"];


return (
<section className="py-16 text-gray-200">
<h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
<div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
{skills.map((skill) => (
<motion.div
key={skill}
className="p-4 bg-gray-800 shadow rounded text-center"
whileHover={{ scale: 1.05 }}
>
{skill}
</motion.div>
))}
</div>
<h3 className="text-xl font-semibold text-center mt-10">Languages</h3>
<p className="text-center mt-2">{languages.join(", ")}</p>
</section>
);
}