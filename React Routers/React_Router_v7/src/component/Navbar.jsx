import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="flex justify-center gap-4 mt-4 text-2xl bg-gray-200 p-4 rounded-lg ">
        <NavLink
          to="/home"
          className={({ isActive }) => (isActive ? "text-blue-500" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "text-blue-500" : "")}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "text-blue-500" : "")}
        >
          Contact
        </NavLink>
        <NavLink
          to="/services"
          className={({ isActive }) => (isActive ? "text-blue-500" : "")}
        >
          Services
        </NavLink>
      </div>
    </>
  );
}

export default Navbar;
