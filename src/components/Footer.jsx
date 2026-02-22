import { FaLinkedin, FaGithub } from "react-icons/fa"; // Using react-icons

function Footer() {
  return (
    <footer className="mt-auto bg-gradient-to-r from-blue-700 to-purple-700 text-white py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <p className="text-sm">
          © 2026 Hamza Saif | All Rights Reserved
        </p>

      

      
        <div className="flex gap-4">
          <a href="https://linkedin.com/in/hamzasaif" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
            <FaLinkedin size={24} />
          </a>
          <a href="https://github.com/hamzasaif0" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
            <FaGithub size={24} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;