import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";
import Header from "./Header";
import "./ProductList.css";

const plants = [
  {
    id: 1,
    name: "Snake Plant",
    category: "Air Purifying",
    price: 25,
    image: "/images/snake-plant.jpg",
  },
  {
    id: 2,
    name: "Peace Lily",
    category: "Air Purifying",
    price: 30,
    image: "/images/peace-lily.jpg",
  },
  {
    id: 3,
    name: "Aloe Vera",
    category: "Succulents",
    price: 18,
    image: "/images/aloe-vera.jpg",
  },
  {
    id: 4,
    name: "Jade Plant",
    category: "Succulents",
    price: 20,
    image: "/images/jade-plant.jpg",
  },
  {
    id: 5,
    name: "Monstera",
    category: "Tropical",
    price: 35,
    image: "/images/monstera.jpg",
  },
  {
    id: 6,
    name: "Fiddle Leaf Fig",
    category: "Tropical",
    price: 40,
    image: "/images/fiddle-leaf.jpg",
  },
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const isAdded = (id) => {
    return cartItems.some((item) => item.id === id);
  };

  const categories = [...new Set(plants.map((plant) => plant.category))];

  return (
    <div>
      <Header />

      <div className="product-page">

        <h1>Our Indoor Plants</h1>

        {categories.map((category) => (
          <div key={category}>

            <h2>{category}</h2>

            <div className="product-container">

              {plants
                .filter((plant) => plant.category === category)
                .map((plant) => (

                <div className="product-card" key={plant.id}>

                  <img 
                    src={plant.image} 
                    alt={plant.name}
                  />

                  <h3>{plant.name}</h3>

                  <p>${plant.price}</p>

                  <button
                    disabled={isAdded(plant.id)}
                    onClick={() => dispatch(addItem(plant))}
                  >
                    {isAdded(plant.id)
                      ? "Added ✓"
                      : "Add to Cart"}
                  </button>

                </div>

              ))}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProductList;