import React, { useState } from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/data";
import Navbar from "./Navbar";

const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);

  const toggleMenu = () => setMenuOpened((prev) => !prev);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 py-3">
      {/* Container */}
      <div className="max-padd-container flexBetween">
        {/* Logo */}
        <div className="flex flex-1">
          <Link to="/" className="flex items-end">
            <img src={assets.logoImg} alt="logo" className="h-12" />
            <div className="ml-2">
              <span className="hidden sm:block font-extrabold text-3xl relative top-1 left-1">
                Aink
              </span>
              <span className="hidden sm:block font-extrabold text-xs text-solid">
                Cafe
              </span>
            </div>
          </Link>
        </div>

        <div className="flexCenter flex-1">
          {/* NAVBAR */}
          <Navbar
            setMenuOpened={setMenuOpened}
            containerStyle={
              menuOpened
                ? "flex items-start flex-col gap-y-8 fixed top-16 right-6 p-5 bg-white shadow-md w-52 ring-1 ring-slate-900/5 z-50"
                : "hidden lg:flex gap-x-5 xl:gap-x-10 medium-15 p-1"
            }
          />
        </div>

        {/* BUTTON & PROFILE */}
        <div className="flex flex-1 items-center sm:justify-end gap-x-4 sm:gap-x-6">
          {/* Menu toggle */}
          <div className="relative lg:hidden w-7 h-6">
            <img
              onClick={toggleMenu}
              src={assets.menu}
              alt="open menu"
              className={`absolute inset-0 lg:hidden cursor-pointer transition-opacity duration-700 ${
                menuOpened ? "opacity-0" : "opacity-100"
              }`}
            />
            <img
              onClick={toggleMenu}
              src={assets.menuClose}
              alt="close menu"
              className={`absolute inset-0 lg:hidden cursor-pointer transition-opacity duration-700 ${
                menuOpened ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* UserProfile */}
          <div>
            <button className="btn-solid flexCenter gap-2">
              Login
              <img src={assets.user} alt="user" className="invert w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
