import React from "react";
import { useState } from "react";

function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  let submitlogin = async (e) => {
    e.preventDefault();
    let data = { email, password };
    let res = await fetch("https://ecommerce-backend-hy7k.onrender.com/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        alert("Login Successful");
      });
  };

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={submitlogin}>
        <div>
          <label>Email</label>
          <br />
          <input
            type="email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>

        <div>
          <label>Password</label>
          <br />
          <input
            type="password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </>
  );
}

export default Login;
