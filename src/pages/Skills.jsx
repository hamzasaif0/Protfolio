function Skills() {
  const skills = [
    "React JS",
    "JavaScript",
    "Node.js",
    "Express",
    "MongoDB",
    "MySQL",
    "C++",
    "HTML/CSS",
    "Git & GitHub",
    "REST APIs"
  ];

  return (
    <div className="p-10 text-center">
      <h2 className="text-4xl font-bold mb-10 text-blue-900 dark:text-cyan-400">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white shadow-lg px-6 py-3 rounded-xl dark:bg-slate-800"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;