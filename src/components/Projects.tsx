import React from 'react';
import { ExternalLink, Github, Droplets, PenTool, Hotel, CheckSquare } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "JalMitra – Smart Water Management System",
    description: "A scalable platform to monitor and manage water resources efficiently. It helps track usage, predict shortages, and promote sustainable practices.",
    icon: <Droplets className="w-8 h-8 text-blue-600" />,
    tech: ["React.js", "React Context", "Tailwind CSS", "Recharts", "Node.js"],
    features: ["Dashboard with real-time data visualization", "Insights on consumption", "Clean and responsive UI"],
    liveUrl: "https://jalmitra12.netlify.app/dashboard",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "BlogSpace – Blogging Platform",
    description: "A minimalistic blogging platform where users can write, edit, and publish blogs with ease.",
    icon: <PenTool className="w-8 h-8 text-purple-600" />,
    tech: ["React.js", "Firebase Authentication", "Firestore Database"],
    features: ["User login/signup", "Rich-text editor for blogs", "Live blog feed", "CRUD functionality"],
    liveUrl: "https://blogspace6477.netlify.app/",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "StayLux – Hotel Booking Website",
    description: "A modern hotel booking site designed for luxury stays with smooth navigation and booking flow.",
    icon: <Hotel className="w-8 h-8 text-amber-600" />,
    tech: ["React.js", "Tailwind CSS", "API integration"],
    features: ["Room listings", "Booking system", "Responsive design for all devices"],
    liveUrl: "https://staylux.netlify.app/",
    gradient: "from-amber-500 to-orange-500"
  },
  {
    id: 4,
    title: "Task Manager App",
    description: "A task manager app with user authentication and CRUD features for managing tasks.",
    icon: <CheckSquare className="w-8 h-8 text-green-600" />,
    tech: ["React.js", "Node.js", "MongoDB", "Express", "JWT Authentication"],
    features: ["Sign-up/login", "Add/edit/delete tasks", "Toggle status (pending/completed)", "Backend deployed on Render"],
    liveUrl: "#",
    gradient: "from-green-500 to-emerald-500"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects 🚀</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-8">
                <div className="flex items-center mb-4">
                  {project.icon}
                  <h3 className="text-2xl font-bold text-gray-900 ml-3">{project.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex gap-4">
                  <a 
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </a>
                  <a 
                    href="#"
                    className="flex items-center px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition-colors"
                  >
                    <Github size={16} className="mr-2" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;