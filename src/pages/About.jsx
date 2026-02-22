import { motion } from "framer-motion";

function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-10 max-w-4xl mx-auto"
    >
      <h2 className="text-4xl font-bold mb-6 text-blue-900 dark:text-cyan-400">
        About Me
      </h2>

      <p className="text-lg leading-8 text-slate-700 dark:text-gray-300 mb-4">
        I am Hamza Saif, a MERN Stack developer based in Pakistan. I specialize 
        in building scalable and responsive web applications using modern 
        technologies like React, Node.js, Express, MongoDB, and MySQL.
      </p>

      <p className="text-lg leading-8 text-slate-700 dark:text-gray-300 mb-4">
        My journey in software development started with learning C++ and data 
        structures. I then moved to web development and built multiple academic 
        and personal projects, including database systems, task schedulers, and 
        full-stack apps.
      </p>

      <p className="text-lg leading-8 text-slate-700 dark:text-gray-300">
        I am driven by problem-solving, enjoy collaborating on projects, and aim 
        to create software that has real-world impact.
      </p>
    </motion.div>
  );
}

export default About;