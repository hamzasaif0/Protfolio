function Experience() {
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-blue-900 dark:text-cyan-400">
        Experience
      </h2>

      <div className="bg-white shadow-lg p-6 rounded-xl dark:bg-slate-800 mb-6">
        <h3 className="text-xl font-semibold">Academic Projects</h3>
        <p className="mt-3 text-slate-700 dark:text-gray-300">
          Built multiple database and algorithm projects using MySQL, C++, 
          and data structures.
        </p>
      </div>

      <div className="bg-white shadow-lg p-6 rounded-xl dark:bg-slate-800 mb-6">
        <h3 className="text-xl font-semibold">Personal Projects</h3>
        <p className="mt-3 text-slate-700 dark:text-gray-300">
          Developed web applications using React, Node.js, Express, MongoDB, 
          including this portfolio.
        </p>
      </div>

      <div className="bg-white shadow-lg p-6 rounded-xl dark:bg-slate-800">
        <h3 className="text-xl font-semibold">Learning & Growth</h3>
        <p className="mt-3 text-slate-700 dark:text-gray-300">
          Continuously improving backend skills, REST API design, and 
          full-stack development.
        </p>
      </div>
    </div>
  );
}

export default Experience;