import React from "react";
import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <div>
      <div style={{ textAlign: "center" }}>
        <h1>Page Not Found</h1>
        <h2>Error: 404</h2>
        <div>
          <Link to={"/"}>Back to home </Link>
        </div>
        <img
          style={{ width: "50%", height: "500px" }}
          src="https://png.pngtree.com/png-clipart/20220125/original/pngtree-oops-404-error-with-a-broken-electric-line-concept-png-image-png-image_7222903.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default PageNotFound;
