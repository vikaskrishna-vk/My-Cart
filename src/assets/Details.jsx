import React from "react";

function Details(props) {
  return (
    <>
      <div style={{ border: "2px solid red", backgroundColor: "orange" }}>
        <h1>Hello</h1>
        <p>Name:{props.name}</p>
        <p>Age:{props.age}</p>
      </div>
    </>
  );
}

export default Details;
