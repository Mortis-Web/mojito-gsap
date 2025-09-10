import { HashLink } from "react-router-hash-link";
import logo from "../assets/images/logo.png";
import { navLinks } from "../constants/index";

const Navbar = () => {
  return (
    <nav className="px-10">
      <div className="flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2">
          <img src={logo} alt="Velvet Pour logo" />
          <p>Velvet Pour</p>
        </a>
        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <HashLink smooth to={`#${link.id}`}>
                {link.title}
              </HashLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
