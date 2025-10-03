import { MenuIcon, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="z-50 border-b border-red-800 shadow-md bg-red-950/95 backdrop-blur-sm w-full h-16 fixed top-0 left-0 flex items-center justify-between px-6">
        <div className="text-white font-extrabold text-2xl tracking-wide">
          TSM NEWS
        </div>

        <ul className="hidden md:flex items-center gap-6 text-white">
          {["Home", "News", "Achievement", "Contact"].map((item, i) => (
            <li key={i}>
              <a
                href="#"
                className="relative font-medium text-lg hover:text-yellow-400 transition-colors duration-300">
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden w-8 h-8 flex items-center justify-center relative"
          onClick={() => setIsOpen(!isOpen)}>
          <MenuIcon
            className={`text-white w-7 h-7 absolute transition-all duration-300 ${
              isOpen ? "opacity-0 scale-50" : "opacity-100 scale-100"
            }`}/>
          <X
            className={`text-white w-7 h-7 absolute transition-all duration-300 ${
              isOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed md:hidden top-16 left-0 w-full bg-red-950/95 backdrop-blur-sm shadow-lg transition-transform duration-500 ${
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-6 text-white text-lg font-medium">
          <li>
            <a href="#Home" className="hover:text-yellow-400 transition-colors">
              Beranda
            </a>
          </li>
          <li>
            <a href="#News" className="hover:text-yellow-400 transition-colors">
              Berita
            </a>
          </li>
          <li>
            <a href="#NewsPage" className="hover:text-yellow-400 transition-colors">
              Kejuaraan
            </a>
          </li>
          <li>
            <a href="#Kontak" className="hover:text-yellow-400 transition-colors">
              Kontak
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;