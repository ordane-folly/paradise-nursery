import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../redux/CartSlice";
import Header from "./Header";
import { Link } from "react-router-dom";
import "./CartItem.css";

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const totalPlants = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalCost = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  };

  const decreaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1,
      })
    );
  };


  return (
    <div>

      <Header />

      <div className="cart-page">

        <h1>Shopping Cart</h1>

        <h2>
          Total Plants: {totalPlants}
        </h2>

        <h2>
          Total Cost: ${totalCost}
        </h2>


        {cartItems.length === 0 ? (

          <p>Your cart is empty</p>

        ) : (

          cartItems.map((item) => (

            <div className="cart-item" key={item.id}>


              <img 
                src={item.image}
                alt={item.name}
              />


              <div>

                <h3>
                  {item.name}
                </h3>

                <p>
                  Unit Price: ${item.price}
                </p>

                <p>
                  Quantity: {item.quantity}
                </p>


                <p>
                  Total:
                  ${item.price * item.quantity}
                </p>


                <button
                  onClick={() => increaseQuantity(item)}
                >
                  +
                </button>


                <button
                  onClick={() => decreaseQuantity(item)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>


                <button
                  onClick={() =>
                    dispatch(removeItem(item.id))
                  }
                >
                  Remove
                </button>


              </div>


            </div>

          ))

        )}


        <div className="cart-buttons">


          <Link to="/products">

            <button>
              Continue Shopping
            </button>

          </Link>


          <button
            onClick={() => alert("Coming Soon")}
          >
            Checkout
          </button>


        </div>


      </div>

    </div>
  );
}

export default CartItem;