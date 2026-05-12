import React from "react";
import { useStateValue } from "../StateProvider";

export default function Main({ products }) {
  const [{ basket }, dispatch] = useStateValue();

  const addToBasket = (item) => {
    
    dispatch({
      type: "ADD_TO_BASKET",
      item: {
        id: item.name, 
        title: item.name,
        image: item.image,
        price: item.price,
        rating: item.rating,
      },
    });
  };

  return (
    <div>
      <div className="main">
        <div className="product-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <h2>{product.title}</h2>

              <div className="products-items">
                {product.items.map((item, itemIndex) => (
                  <div className="item" key={itemIndex}>
                    <img src={item.image} alt={item.name} />
                    <p>{item.name}</p>
                    <p className="item-price">R{item.price.toFixed(2)}</p>
                    <p className="item-rating">Rating: {item.rating} ★</p>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToBasket(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
