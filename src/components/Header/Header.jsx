import svg from "../../assets/e-svg.svg"
import { useState } from 'react';
function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="bg-gray-950/80 backdrop-blur-sm z-[1000] w-full fixed top-0 left-0">
        <nav className="bg-transparent">
          <div className="container mx-auto flex justify-between items-center px-4 py-3">
            <div className="text-white text-2xl font-bold">
                <a href="#" className="flex items-center ">
                <img src={svg} alt="Elarion" className="h-8 w-auto"/>
                  larion
                </a>
            </div>
            {/* Hamburger Button for Mobile */}
            <button className="text-white md:hidden" 
                onClick={() => setIsOpen(!isOpen)} 
                aria-label="Toggle menu">
              <svg className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}/>
                </svg>
                </button>
            {/* Menu Items */}
            <ul className={`${isOpen ? 'block' : 'hidden'} md:flex md:space-x-4 absolute md:static top-14 left-0 w-full md:w-auto bg-gray-950/80 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none p-4 md:p-0 transition-all duration-300 ease-in-out`}>
              <li><a href="#about"
                   className="text-white hover:text-gray-400 block py-4 md:py-0"
                   onClick={() => setIsOpen(false)}>About</a></li>
              <li><a href="#project" 
                     className="text-white hover:text-gray-400 block py-4 md:py-0"
                     onClick={() => setIsOpen(false)}>Project</a></li>
              <li><a href="#skills"
                     className="text-white hover:text-gray-400 block py-4 md:py-0"
                     onClick={() => setIsOpen(false)}>Skills</a></li>
              <li><a href="#services" 
                     className="text-white hover:text-gray-400 block py-4 md:py-0" 
                     onClick={() => setIsOpen(false)}>Services</a></li>
              <li><a href="#contact" 
                     className="text-white hover:text-gray-400 block py-4 md:py-0"
                     onClick={() => setIsOpen(false)}>Contact</a></li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
}

export default App;