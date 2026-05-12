import React from "react";
import { useStateValue } from "../StateProvider";
import { getBasketTotal } from "../reducer";
import "./Cart.css"

function Cart() {
  const [{ basket }, dispatch] = useStateValue();

  const removeFromBasket = (id) => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };

  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      {basket?.length === 0 ? (
        <p></p>
      ) : (
        <>
          <div className="cart-items">
            {basket.map((item, index) => (
              <div className="cart-item" key={`${item.id}-${index}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-price">
                    <small>R</small>
                    <strong>{item.price.toFixed(2)}</strong>
                  </p>
                  <div className="cart-item-rating">
                    {Array(Math.max(0, Math.floor(item.rating || 0)))
                      .fill()
                      .map((_, i) => (
                        <p key={i}>🌟</p>
                      ))}
                  </div>
                  <button onClick={() => removeFromBasket(item.id)}>
                    Remove from Basket
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>
              Subtotal ({basket.length} items): <small>R</small>
              <strong>{getBasketTotal(basket).toFixed(2)}</strong>
            </h3>
            <button>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
