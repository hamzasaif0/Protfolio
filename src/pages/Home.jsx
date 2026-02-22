import { motion } from "framer-motion";
import ProfilePic from "../assets/ProfilePic.jpeg"; 

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-24 px-6 md:px-0"
    >
    <motion.img
  src={ProfilePic}
  alt="Hamza Saif"
  className="w-40 h-40 mx-auto rounded-full shadow-lg mb-8 object-cover"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
/>

   
      <h2 className="text-5xl font-bold text-blue-900 dark:text-cyan-400 mb-6">
        Hi, I'm Hamza 👋
      </h2>
      <p className="text-xl text-slate-700 dark:text-gray-300 mb-6">
        MERN Stack Developer | Backend Enthusiast | Software Engineer
      </p>
      <p className="text-lg text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
        I design and build scalable web applications, robust backend APIs, 
        and interactive user interfaces. I am passionate about learning new 
        technologies and contributing to real-world projects.
      </p>
    </motion.div>
  );
}

export default Home;