import React from "react";

function Navbar() {
  return (
    <div className="navbar">
      <h2 className="logo">weather forcasting </h2>
      <div className="nav-links">
        <span>Live Map</span>
        <span>Spots</span>
        <span>Widgets</span>
        <button className="signin">Sign in</button>
      </div>
    </div>
  );
}

export default Navbar;