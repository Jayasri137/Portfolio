import React from "react";
import { motion } from "framer-motion";

export default function Experience() {
return (
<section className="py-16 text-gray-200">
<h2 className="text-3xl font-bold text-center mb-8">Experience</h2>
<motion.div
className="max-w-3xl mx-auto bg-gray-800 shadow p-6 rounded"
whileHover={{ scale: 1.02 }}
>
<h3 className="font-semibold">Jr. Executive - Order Processing</h3>
<p className="text-sm">AKR Industries Pvt Ltd | Aug 2024 - Present</p>
<ul className="list-disc ml-6 mt-4 space-y-2 text-left">
<li>Processed 50–80 daily apparel orders in ERP with 98% accuracy.</li>
<li>Coordinated with cross-functional teams to resolve order discrepancies.</li>
<li>Prepared order sheets, packing lists, and shipment docs.</li>
<li>Assisted in creating and maintaining order budgets and cost sheets.</li>
</ul>
</motion.div>
</section>
);
}