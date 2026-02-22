function Contact() {
  return (
    <div className="p-10 text-center">
      <h2 className="text-4xl font-bold mb-10 text-blue-900 dark:text-cyan-400">
        Contact Me
      </h2>

      <div className="bg-white shadow-lg p-8 rounded-xl max-w-xl mx-auto dark:bg-slate-800">
        <p className="mb-4">📧 Email: hamza@example.com</p>
        <p className="mb-4">
          🔗 LinkedIn: 
          <a href="https://linkedin.com/in/hamzasaif" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-cyan-300"> hamzasaif</a>
        </p>
        <p className="mb-4">
          💻 GitHub: 
          <a href="https://github.com/hamzasaif0" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-cyan-300"> hamzasaif0</a>
        </p>
        <p>📍 Location: Pakistan</p>
      </div>
    </div>
  );
}

export default Contact;