import { useEffect } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  useEffect(() => {
    const navbar = document.querySelector("nav");

    window.addEventListener("scroll", function () {
      if (window.scrollY > 0) {
        navbar.classList.add("small-navbar");
      } else {
        navbar.classList.remove("small-navbar");
      }
    });
  }, []);

  return (
    <nav className="navbar bg-secondary fixed top-0 start-0 end-0 z-1 text-white py-3 px-24">
      <div className="container">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <NavLink
            to="/"
            className="text-size3 font-bold flex items-center space-x-3 rtl:space-x-reverse"
          >
            START FRAMEWORK
          </NavLink>
          <button
            data-collapse-toggle="navbar-default"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden ring-1 ring-gray-950  focus:ring-5 focus:ring-gray-950"
            aria-controls="navbar-default"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
          <div className="hidden w-full md:block md:w-auto" id="navbar-default">
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
              <li className="me-2">
                <NavLink
                  to="/about"
                  className="block py-2 px-3 rounded-lg font-bold focus:bg-main w-fit"
                >
                  ABOUT
                </NavLink>
              </li>
              <li className="me-2">
                <NavLink
                  to="/portfolio"
                  className="block py-2 px-3 rounded-lg font-bold focus:bg-main w-fit"
                >
                  PORTFOLIO
                </NavLink>
              </li>
              <li className="me-2">
                <NavLink
                  to="/contact"
                  className="block py-2 px-3 rounded-lg font-bold focus:bg-main w-fit"
                >
                  CONTACT
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
