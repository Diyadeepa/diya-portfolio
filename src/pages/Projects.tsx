const projects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with React, Tailwind and modern UI.",
    tech: ["React", "Tailwind", "TypeScript"],
    github: "#",
    live: "#",
    image: "https://via.placeholder.com/400x250",
  },
  {
    title: "Todo App",
    description: "Full-stack MERN todo app with CRUD functionality.",
    tech: ["React", "Node", "MongoDB"],
    github: "#",
    live: "#",
    image: "https://via.placeholder.com/400x250",
  },
];

const Projects = () => {
  return (
    <div className="bg-black text-white px-6 md:px-16 py-16 min-h-screen">
      
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        My <span className="text-purple-400">Projects</span>
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          
          <div
            key={index}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition transform hover:-translate-y-2"
          >
            
            {/* IMAGE */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            {/* CONTENT */}
            <div className="p-6">
              
              <h2 className="text-xl font-semibold">
                {project.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-sm bg-purple-500/20 text-purple-400 px-2 py-1 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="flex gap-4 mt-6">
                <a
                  href={project.github}
                  className="px-4 py-2 border border-purple-400 text-purple-400 rounded hover:bg-purple-500 hover:text-white transition"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
                >
                  Live Demo
                </a>
              </div>

            </div>
          </div>

        ))}
      </div>
    </div>
  );
};

export default Projects;