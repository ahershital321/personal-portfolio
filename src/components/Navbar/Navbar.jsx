import React from "react";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Shital Aher
      </div>

      <ul className="nav-links">
        <li>
          <Link to="about" smooth={true} duration={500}>
            About
          </Link>
        </li>

        <li>
          <Link to="skills" smooth={true} duration={500}>
            Skills
          </Link>
        </li>

        <li>
          <a href="#experience">Experience</a>
        </li>

        <li>
          <Link to="education" smooth={true} duration={500}>
            Education
          </Link>
        </li>

        <li>
          <Link to="projects" smooth={true} duration={500}>
            Projects
          </Link>
        </li>

        <li>
          <a href="#certificates">Certificates</a>
        </li>

        <li>
          <Link to="contact" smooth={true} duration={500}>
            Contact
          </Link>
        </li>
      </ul>

    </nav>
  );
}

export default Navbar;
