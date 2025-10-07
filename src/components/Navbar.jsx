import { useState } from "react";
import { logo, menublack, close } from "../assets";
import { navLinks } from "../constants/index";

const Navbar = () => {
  // Crear el estado para el menú desplegable
  const [toggle, setToggle] = useState(false);

  return (
    // Navbar para desktop y tablet
    <nav className="w-full 
    flex 
    py-6 
    justify-between 
    items-center navbar">
      <img src={logo} alt="hoobank" 
      className="w-[70px] h-[70px] 
      rounded-full 
      object-cover" />
      <ul className="list-none 
      sm:flex hidden 
      justify-end item 
      center flex-1">
        {navLinks.map((nav, index) => (
          <li
            key={nav.id}
            className={`
              font-poppins 
              font-normal 
              cursor-pointer 
              text-[22px] 
              ${index === navLinks.length - 1 ? "mr-0" : "mb-4"}
               text-black mr-10`
            }
          >
            <a href={`#${nav.id}`}>{nav.title}</a>
          </li>
        ))}
      </ul>
      {/* Navbar para mobile */}
      <div className="sm:hidden flex flex-1 justify-end items-center">
        <img
          src={toggle ? close : menublack}
          alt="menu"
          className="
          w-[28px] 
          h-[28px]
          
          object-contain"
          onClick={() => setToggle((prev) => !prev)}
        />
        <div
          className={`${
            toggle ? "flex" : "hidden"
          } p-6 
          bg-black-gradient 
          absolute top-20 
          right-0 
          mx-4 
          my-2 
          min-w-[140px] 
          rounded-xl sidebar`}
        >
          <ul className="list-none flex flex-col justify-end item center flex-1">
            {navLinks.map((nav, index) => (
              <li
                key={nav.id}
                className={
                  `font-poppins 
                  font-medium 
                  cursor-pointer 
                  text-[18px] ${
                  index === navLinks.length - 1 ? "mr-0" : "mr-10"
                } text-white mr-10`}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
