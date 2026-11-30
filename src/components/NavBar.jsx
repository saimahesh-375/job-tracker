import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";

function NavBar() {
  const { isAuthenticated, user } = useAuth0();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">J</span>
        <span>Job<span className="brand-highlight">Tracker</span></span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/applications">Applications</Link>
      </div>

      <div className="nav-auth">
        {isAuthenticated ? (
          <div className="user-card">
            {user?.picture && (
              <img src={user.picture} alt="Profile" />
            )}
            <span className="user-name">
              {user?.name || "User"}
            </span>
            <LogoutButton />
          </div>
        ) : (
          <LoginButton />
        )}
      </div>
    </nav>
  );
}

export default NavBar;
