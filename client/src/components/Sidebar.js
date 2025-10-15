import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaPlusCircle,
  FaInfoCircle,
  FaEnvelope,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-indigo-600 text-white flex items-center gap-3 px-4 py-3 rounded-md"
      : "text-gray-600 hover:bg-indigo-100 flex items-center gap-3 px-4 py-3 rounded-md";

  return (
    <>
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-indigo-600 text-white rounded-md"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label="Toggle Sidebar"
      >
        {isCollapsed ? <FaTimes /> : <FaBars />}
      </button>
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-md flex flex-col z-40 transition-transform duration-300 ${
          isCollapsed ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:w-64`}
      >
        <nav className="flex flex-col flex-grow overflow-y-auto pt-8">
          <NavLink
            to="/profile"
            className={linkClass}
            onClick={() => setIsCollapsed(false)}
          >
            <FaUser /> <span>Profile</span>
          </NavLink>

          <NavLink
            to="/add-task"
            className={linkClass}
            onClick={() => setIsCollapsed(false)}
          >
            <FaPlusCircle /> <span>Add Task</span>
          </NavLink>

          <NavLink
            to="/about"
            className={linkClass}
            onClick={() => setIsCollapsed(false)}
          >
            <FaInfoCircle /> <span>About</span>
          </NavLink>

          <NavLink
            to="/contact"
            className={linkClass}
            onClick={() => setIsCollapsed(false)}
          >
            <FaEnvelope /> <span>Contact Us</span>
          </NavLink>

          <button
            onClick={handleLogout}
            className="mt-auto flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-100 rounded-md"
          >
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </nav>
      </aside>

      {isCollapsed && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={() => setIsCollapsed(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
