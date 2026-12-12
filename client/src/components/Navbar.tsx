import { NavLink, useNavigate } from "react-router-dom";
import api from "../services/api";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null") as
    | { username?: string; role: string }
    | null;

  const logout = async () => {
    try {
      await api.post("/auth/signout", {});
    } catch {
      // The local session is still cleared if the backend is unavailable.
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header className="navbar">
      <div className="nav-container">
        <NavLink to="/" className="logo">
          <img
            src="/favicon.png"
            alt="Syeda Anamta Aziz"
            className="logo-image"
          />
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end className={getNavClass}>Home</NavLink>
          <NavLink to="/about" end className={getNavClass}>About</NavLink>
          <NavLink to="/education" end className={getNavClass}>Education</NavLink>
          <NavLink to="/projects" end className={getNavClass}>Projects</NavLink>
          <NavLink to="/services" end className={getNavClass}>Services</NavLink>
          <NavLink to="/contact" end className={getNavClass}>Contact</NavLink>
          {user ? (
            <button type="button" className="nav-link" onClick={logout}>Logout</button>
          ) : (
            <>
              <NavLink to="/login" className={getNavClass}>Login</NavLink>
              <NavLink to="/register" className={getNavClass}>Sign Up</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
