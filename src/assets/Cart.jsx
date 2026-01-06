import React from "react";

function Cart(props) {
  return (
    <>
      <div style={{ border: "2px solid blue", backgroundColor: "lightgreen" }}>
        <img src={props.image} alt="" />
        <p>MovieName:{props.movieName}</p>
        <p>Rating:{props.rating}</p>
      </div>
    </>
  );
}

export default Cart;
