import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePaadasalai } from "../context/PaadasalaiContext.jsx";

export default function Header({
  showToggle = true,
  sidebarOpen = false,
  onToggleSidebar,
  sidebarLabel = "Toggle left navigation",
  navLinks = [],
  subnavItems = null,
  subnavId = "home-subnav",
  noPrint = false
}) {
  const { currentUser, logout } = usePaadasalai();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className={`w3-header${noPrint ? " no-print" : ""}`}>
      <div className="w3-topbar">
        <div className="w3-topbar-full">
          <div className="w3-left-cluster">
            {showToggle && (
              <button
                type="button"
                className="sidebar-toggle-btn"
                id="sidebar-toggle-btn"
                aria-label={sidebarLabel}
                aria-expanded={sidebarOpen}
                aria-controls="left-sidebar"
                onClick={onToggleSidebar}
              >
                {sidebarOpen ? "✕" : "☰"}
              </button>
            )}
            <Link to="/" className="w3-brand">
              <span className="w3-brand-badge" aria-hidden="true">P</span>
              Paadasalai<span className="dot">.</span>
            </Link>
          </div>

          {navLinks.length > 0 && (
            <nav className="w3-main-links" aria-label="Primary navigation">
              {navLinks.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      if (item.href.startsWith("#")) {
                        e.preventDefault();
                        document.getElementById(item.href.slice(1))?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.label} to={item.to}>
                    {item.label}
                  </Link>
                )
              )}
            </nav>
          )}

          <div className="w3-cta-group" id="header-auth-controls">
            {!currentUser ? (
              <>
                <Link to="/certificate" className="w3-pill-btn w3-btn-light">
                  Certificates
                </Link>
                <Link to="/auth?mode=login" className="w3-pill-btn w3-btn-light">
                  Log In
                </Link>
                <Link to="/auth?mode=signup" className="w3-pill-btn w3-btn-green">
                  Sign Up Free
                </Link>
              </>
            ) : (
              <>
                <Link to="/certificate" className="w3-pill-btn w3-btn-gold">
                  Certificates
                </Link>
                <div className="user-chip" title={currentUser.email}>
                  <span className="user-avatar" aria-hidden="true">
                    {currentUser.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                  <span>{currentUser.name.split(" ")[0]}</span>
                </div>
                <button
                  type="button"
                  className="w3-pill-btn w3-btn-light"
                  id="paada-logout-btn"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {subnavItems && (
        <div className="w3-subnav" aria-label="Courses quick strip">
          <div className="w3-subnav-inner" id={subnavId}>
            {subnavItems.map((c) => (
              <Link
                key={c.id}
                to={`/course?track=${c.id}`}
                className={c.isCurrent ? "is-current" : undefined}
              >
                {c.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}