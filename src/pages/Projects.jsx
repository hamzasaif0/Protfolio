function Projects() {
  return (
    <div className="p-10">
      <h2 className="text-4xl font-bold mb-10 text-center text-blue-900 dark:text-cyan-400">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white shadow-lg rounded-xl p-6 dark:bg-slate-800">
          <h3 className="font-bold text-lg">Property Management System</h3>
          <p className="text-sm mt-2">
            Designed and implemented a normalized MySQL database to manage 
            co-working spaces. Role: Database Designer & Developer.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 dark:bg-slate-800">
          <h3 className="font-bold text-lg">Wedding Dress Database</h3>
          <p className="text-sm mt-2">
            Developed SQL database schema with constraints and queries for 
            managing wedding dresses inventory. Role: SQL Developer.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 dark:bg-slate-800">
          <h3 className="font-bold text-lg">Task Scheduler (MinHeap)</h3>
          <p className="text-sm mt-2">
            Implemented a priority-based task scheduling system in C++ using MinHeap.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 dark:bg-slate-800">
          <h3 className="font-bold text-lg">Portfolio Website</h3>
          <p className="text-sm mt-2">
            Built this React-based professional portfolio to showcase my skills, 
            projects, and achievements.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 dark:bg-slate-800">
          <h3 className="font-bold text-lg">GitHub Projects</h3>
          <p className="text-sm mt-2">
            Multiple personal projects hosted on GitHub: 
            <a href="https://github.com/hamzasaif0" className="text-blue-600 dark:text-cyan-300" target="_blank" rel="noopener noreferrer"> hamzasaif0</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Projects;