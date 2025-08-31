import React from 'react';
import { Code, Server, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Code className="w-8 h-8 text-blue-600" />,
    skills: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    color: "blue"
  },
  {
    title: "Backend",
    icon: <Server className="w-8 h-8 text-green-600" />,
    skills: ["Node.js", "Express.js", "MongoDB", "Firebase"],
    color: "green"
  },
  {
    title: "Tools & Deployment",
    icon: <Wrench className="w-8 h-8 text-purple-600" />,
    skills: ["Git", "GitHub", "Netlify", "Vercel", "Render"],
    color: "purple"
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Technologies 🛠️</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center mb-6">
                {category.icon}
                <h3 className="text-2xl font-bold text-gray-900 ml-3">{category.title}</h3>
              </div>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className={`px-4 py-3 bg-white rounded-lg border-l-4 border-${category.color}-500 shadow-sm hover:shadow-md transition-shadow`}
                  >
                    <span className="text-gray-800 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;