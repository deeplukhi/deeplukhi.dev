import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems: {
  label: string;
  type: "anchor" | "page";
  target: string;
}[] = [
  { label: "home", type: "anchor", target: "home" },
  { label: "about", type: "anchor", target: "about" },
  { label: "projects", type: "page", target: "/projects" },
  { label: "experience", type: "page", target: "/experience" },
  { label: "skills", type: "anchor", target: "skills" },
  { label: "contact", type: "anchor", target: "contact" },
];

const Navbar = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const scrollToElem = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element !== null) {
      window.scrollTo({
        top: elementId === "home" ? 0 : element.offsetTop - 100,
        left: 0,
        behavior: "smooth",
      });
    }
  };

  const handleNav = (item: (typeof navItems)[number]) => {
    setMenuVisible(false);
    if (item.type === "page") {
      navigate(item.target);
      return;
    }
    if (isHome) {
      scrollToElem(item.target);
      return;
    }
    navigate(`/?scroll=${item.target}`);
    setTimeout(() => {
      scrollToElem(item.target);
    }, 300);
  };

  const closeMenuIfWideScreen = () => {
    if (window.innerWidth > 600) {
      setMenuVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("resize", closeMenuIfWideScreen);
    return () => {
      window.removeEventListener("resize", closeMenuIfWideScreen);
    };
  }, []);

  return (
    <div id="navbarsection" className="navbar-section">
      <div id="menuicon">
        {menuVisible ? (
          <X
            size={42}
            onClick={() => setMenuVisible(!menuVisible)}
            id="menuiconimage"
          />
        ) : (
          <Menu
            size={42}
            onClick={() => setMenuVisible(!menuVisible)}
            id="menuiconimage"
          />
        )}
      </div>
      <div className={`navbar ${menuVisible ? "menuopen" : ""}`}>
        {navItems.map((item) => (
          <a
            key={item.label}
            onClick={() => handleNav(item)}
            className="navbar-link"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
