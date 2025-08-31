import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-gray-400 mb-4 md:mb-0">
            <p className="flex items-center">
              Made with <Heart className="w-4 h-4 mx-2 text-red-500" /> by Sarvesh Patil
            </p>
          </div>
          
          <div className="text-gray-400 text-sm">
            © 2025 Sarvesh Patil. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;