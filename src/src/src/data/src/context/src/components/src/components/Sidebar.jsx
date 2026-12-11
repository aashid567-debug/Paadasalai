import React, { useEffect } from "react";

export default function Sidebar({ open, onClose, ariaLabel = "Navigation sidebar", children }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && open) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <>
      <div
        className={`sidebar-backdrop no-print${open ? " is-open" : ""}`}
        id="sidebar-backdrop"
        onClick={onClose}
      />
      <aside
        className={`left-sidebar no-print${open ? " is-open" : ""}`}
        id="left-sidebar"
        aria-label={ariaLabel}
      >
        {children}
      </aside>
    </>
  );
}