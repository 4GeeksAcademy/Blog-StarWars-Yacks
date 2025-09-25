import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar.jsx";

export const Layout = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <Outlet />
      </div>
    </>
  );
};
