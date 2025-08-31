import React from 'react';
import { ArrowDown, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Hi, I'm <span className="text-blue-600">Sarvesh Patil</span> 👋
              </h1>
              <div className="text-xl lg:text-2xl text-gray-600 mb-6">
                Full stack Developer 👨‍💻
              </div>
              <p className="text-lg text-gray-700 leading-relaxed max-w-2xl">
                Passionate about building modern, user-friendly, and scalable web applications. 
                I enjoy solving real-world problems with clean UI/UX, efficient backend logic, 
                and seamless integrations.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#projects" 
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                View My Work
                <ArrowDown className="ml-2" size={20} />
              </a>
              <a 
                href="mailto:sarveshpatil6477@gmail.com" 
                className="inline-flex items-center px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                <Download className="mr-2" size={20} />
                Get Resume
              </a>
            </div>
          </div>
          
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="/my pic compreeees23.jpg" 
                  alt="Sarvesh Patil" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl">👨‍💻</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;