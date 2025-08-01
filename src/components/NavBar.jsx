import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import "../styles/global.css";
import "../styles/NavBar.css";

const Navbar = () => {
  const dropdownRef = useRef();
  const hamburgerRef = useRef();
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1200) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setExploreOpen(false);
      }
      if (hamburgerRef.current && !hamburgerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <div className="outer-nav-wrapper px-10">
      <div className="navbar-container bg-glass border-1 rounded-50 flex justify-between align-center w-100 z-4">
        
        <div className="logo-area flex align-center pl-20">
          <img src="/Zory brown.svg" alt="ZORY" className="logo" />
        </div>

        
        <div className="d-none d-xl-flex flex align-center gap-3">
          <div className="nav-item pxy-10-20 rounded-50 text-16 font-light">
            Gallery
          </div>
          <div className="nav-item pxy-10-20 rounded-50 text-16 font-light">
            AI Design Studio
          </div>
          <div className="nav-item-wrapper relative">
            <div
              className="nav-item pxy-10-20 rounded-50 text-16 font-light flex align-center gap-2 cursor-pointer"
              onClick={() => setExploreOpen((prev) => !prev)}
            >
              Explore
              <FontAwesomeIcon icon={faChevronDown} size="sm" />
            </div>

            {exploreOpen && (
              <div ref={dropdownRef} className="dropdown-menu glass-dropdown">
                <div className="dropdown-item">Blogs</div>
                <div className="dropdown-item">FAQ</div>
                <div className="dropdown-item">About</div>
              </div>
            )}
          </div>
        </div>

        <div className="flex align-center gap-3 pr-20">
          <div className="language-toggle-outer flex align-center gap-2">
            <div className="lang-inner-circle">
              <span>En</span>
            </div>
            <div className="text-14 text-white color-arabic">ع</div>
          </div>

          <div
            className="d-xl-none d-inline-flex relative hamburger-menu"
            onClick={toggleMenu}
            ref={hamburgerRef}
          >
            <img src="/hamicon.svg" alt="Menu" width={24} height={24} />
          </div>
        </div>
      </div>

      {menuOpen && (
        <div ref={hamburgerRef} className="dropdown-menu glass-dropdown">
          <div className="dropdown-item">Blogs</div>
          <div className="dropdown-item">FAQ</div>
          <div className="dropdown-item">About</div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
