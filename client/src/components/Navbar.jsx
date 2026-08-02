import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Home", path: "/home" },
    { label: "My Profile", path: "/profile" },
    { label: "Community Chat", path: "/community" },
    { label: "Music", path: "/music" },
    { label: "Blogs", path: "/blogs" },
    { label: "Themes", path: "/themes" },
    { label: "History", path: "/history" },
    { label: "Feedback", path: "/feedback" },
    { label: "Make My Day", path: "/makemyday" },
    { label: "Log Out", action: () => { localStorage.removeItem("token"); navigate("/"); } },
  ];

  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center">
        <h1 className="nav-logo" onClick={() => navigate("/home")}>HEALed</h1>

        <div className="nav-dropdown">
          <button className="icon-btn" onClick={() => setIsOpen(!isOpen)}>
            ⋮
          </button>

          {isOpen && (
            <>
              <div className="dropdown-overlay" onClick={() => setIsOpen(false)}></div>
              <div className="dropdown-menu glass-card">
                {menuItems.map((item) => (
                  <div
                    key={item.label}
                    className="dropdown-item"
                    onClick={() => {
                      setIsOpen(false);
                      item.path ? navigate(item.path) : item.action();
                    }}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
