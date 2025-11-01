import React from "react";
import { NavLink, Outlet } from "react-router";
import "./header.css";
const College = () => {
  return (
    <div className="college" style={{ textAlign: "center" }}>
      <h1>College Page</h1>
      <NavLink to={"/"}>
        <h3>Go back to home</h3>
      </NavLink>
      <NavLink className="college-link" to="student">
        Student
      </NavLink>
      <NavLink className={"college-link"} to="department">
        Departments
      </NavLink>
      <NavLink className={"college-link"} to="details">
        College Details
      </NavLink>
      <Outlet></Outlet>
    </div>
  );
};

export default College;
