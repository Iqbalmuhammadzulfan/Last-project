import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ containerStyle, setMenuOpened }) => {
  const navLink = [
    { path: "/", title: "Home" },
    { path: "/menu", title: "Menu" },
    { path: "/blog", title: "Blog" },
    { path: "/contact", title: "Contact" },
  ];

  return (
    <nav className={containerStyle}>
      {navLink.map((link) => (
        <NavLink
          onClick={() => setMenuOpened(false)}
          key={link.title}
          to={link.path}
          className={({ isActive }) =>
            `${isActive ? "active-link" : ""} px-3 py-2
             rounded-full uppercase text-m font-bold`
          }
        >
          {link.title}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navbar;
