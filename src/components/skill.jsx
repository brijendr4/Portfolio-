import React, { useState } from 'react';

const skillCategories = [
  {
    category: "Cloud Platforms",
    skills: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker"]
  },
  {
    category: "DevOps Tools",
    skills: ["Terraform", "Jenkins", "GitLab CI/CD", "Ansible", "Prometheus"]
  },
  {
    category: "Backend",
    skills: ["Node.js", "Python", "Go", "Java", "PostgreSQL"]
  },
  {
    category: "Infrastructure",
    skills: ["Linux", "Nginx", "Apache", "HELM", "ArgoCD"]
  }
];

export function SkillGrid() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="max-w-5xl mx-auto my-16 px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 tracking-wide">Technical Expertise</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="neumorphic-card hover:shadow-[10px_10px_20px_#d1d9e6,_-10px_-10px_20px_#ffffff] transition-shadow duration-300"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-4">{category.category}</h3>
            
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  onMouseEnter={() => setHoveredSkill(`${idx}-${i}`)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-default
                    ${hoveredSkill === `${idx}-${i}`
                      ? 'bg-blue-500 text-white shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] scale-110'
                      : 'bg-gray-100 text-gray-600 shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff]'
                    }
                  `}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Certifications Section */}
      <div className="mt-12 neumorphic-card">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Certifications & Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 border-l-4 border-blue-500">
            <div className="font-semibold text-gray-800">AWS Certified</div>
            <div className="text-sm text-gray-600">Solutions Architect</div>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-br from-green-100 to-green-50 border-l-4 border-green-500">
            <div className="font-semibold text-gray-800">Kubernetes</div>
            <div className="text-sm text-gray-600">CKAD Certified</div>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-br from-purple-100 to-purple-50 border-l-4 border-purple-500">
            <div className="font-semibold text-gray-800">Terraform</div>
            <div className="text-sm text-gray-600">Associate Certified</div>
          </div>
        </div>
      </div>
    </section>
  );
}
