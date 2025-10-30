import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center md:items-start">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h1 className="text-2xl font-bold">MyWebsite</h1>
          <p className="text-gray-400 mt-2">© 2025 MyWebsite. All rights reserved.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 text-center md:text-left">
          <div>
            <h2 className="font-semibold mb-2">Company</h2>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold mb-2">Support</h2>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-6 md:mt-0 flex gap-4">
          <a href="#" className="hover:text-white"><FaFacebook size={20} /></a>
          <a href="#" className="hover:text-white"><FaTwitter size={20} /></a>
          <a href="#" className="hover:text-white"><FaInstagram size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
