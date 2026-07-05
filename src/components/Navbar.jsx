import { memo } from "react";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      
      <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center">
        
        <h1 className="text-2xl font-bold tracking-wide">
          TailwindUI
        </h1>

        <ul className="flex flex-col md:flex-row gap-4 md:gap-8 mt-4 md:mt-0 text-lg text-center md:text-left">
          
          <li>
            <a href="#" className="hover:text-yellow-300 transition duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-300 transition duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-300 transition duration-300">
              Services
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-300 transition duration-300">
              Contact
            </a>
          </li>

        </ul>

      </div>
    </nav>
  );
}

export default memo(Navbar);