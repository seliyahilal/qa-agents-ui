import React from "react";
import logo from "../assets/logo.png";

const Header = () => {

  return (
    <div className="header">

      <img src={logo} alt="logo" className="logo"/>

      <h2>QA Agents Dashboard</h2>

    </div>
  );

};

export default Header;