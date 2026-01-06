import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div>
        <header
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            alignItems: "center",
            padding: "10px",
            border: "1px solid black",
            gap: "300px",
          }}
        >
          <div>
            <img
              height={50}
              width={50}
              style={{
                borderRadius: "50%",
                alignItems: "center",
                display: "flex",
              }}
              src="https://res.cloudinary.com/dhdepk5ib/image/upload/v1757696461/samples/ecommerce/leather-bag-gray.jpg"
              alt=""
            />
            <b>MY MART</b>
          </div>
          <nav style={{ display: "flex", gap: "20px" }}>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
            <Link to="/products">Products</Link>
          </nav>
        </header>
      </div>
    </>
  );
}

export default Header;
