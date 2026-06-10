import React from 'react';

const projects = [
  {
    title: "E-Commerce App",
    desc: "A fully functional digital storefront with Stripe payment integration.",
    tags: ["React", "Node.js", "MongoDB"],
    liveLink: "#",
    github: "#"
  },
  {
    title: "AI Chat Dashboard",
    desc: "Real-time analytics tool linking data models to structured user feeds.",
    tags: ["Next.js", "Python", "Tailwind"],
    liveLink: "#",
    github: "#"
  }
];

export function ProjectGrid() {
  return (
    <section id="work" className="max-w-5xl mx-auto my-16 px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 tracking-wide">Featured Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-100 p-6 rounded-2xl shadow-[6px_6px_12px_#d1d9e6,_-6px_-6px_12px_#ffffff] hover:scale-[1.01] transition-transform duration-300 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.desc}</p>
              
              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 text-xs font-semibold text-gray-500 rounded-lg bg-gray-100 shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-4">
              <a href={project.liveLink} className="text-sm font-bold text-blue-500 hover:underline">Live Demo →</a>
              <a href={project.github} className="text-sm font-medium text-gray-500 hover:text-gray-800">Source Code</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
