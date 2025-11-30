import React, { useState } from "react";
import "../style/menu.css";


import beefBurger from "../assets/beefburger.jpg";
import doubleCheeseBeefBurger from "../assets/doublecheeseBEEFburger.jpg";
import mushroomSwissBurger from "../assets/mushroomSwissBurger.jpg";
import bbqBurger from "../assets/bbqBurger.jpg";
import doubleBeefBurger from "../assets/DoubleBeefBurger.jpg";
import mozzarellaBeefBurger from "../assets/MozzarellaBeefBurger.jpg";
import grilledChickenBurger from "../assets/GrilledChickenBurger.jpg";
import spicyChickenBurger from "../assets/SpicyChickenBurger.jpg";
import chickenClubBurger from "../assets/ChickenClubBurger.jpg";
import classicChickenBurger from "../assets/ClassicChickenBurger.jpg";
import bbqChickenBurger from "../assets/BBQChickenBurger.jpg";
import honeyMustardChickenBurger from "../assets/HoneyMustardChickenBurger.jpg";

import caesarSalad from "../assets/CaesarSalad.jpg";
import greekSalad from "../assets/GreekSalad.jpg";
import quinoaSalad from "../assets/QuinoaSalad.jpg";
import chickenPastaSalad from "../assets/ChickenPastaSalad.jpg";
import tunaSalad from "../assets/TunaSalad.jpg";
import allGreenSalad from "../assets/AllGreenSalad.jpg";

import clubSandwich from "../assets/ClubSandwich.jpg";
import grilledChickenSandwich from "../assets/GrilledChickenSandwich.jpg";
import chickenAvocadoSandwich from "../assets/ChickenAvocadoSandwich.jpg";
import tunaSandwich from "../assets/TunaSandwich.jpg";
import bbqChickenSandwich from "../assets/BBQChickenSandwich.jpg";
import phillyChickenSandwich from "../assets/PhillyChickenSandwich.jpg";

import frenchFries from "../assets/FrenchFries.jpg";
import curlyFries from "../assets/CurlyFries.jpg";
import wedges from "../assets/Wedges.jpg";
import chickenStrips from "../assets/ChickenStrips.jpg";
import wings from "../assets/Wings.jpg";
import mozzarellaSticks from "../assets/mozzarellasticks.jpg";

import pepsi from "../assets/Pepsi.jpg";
import pepsiDiet from "../assets/PepsiDiet.jpg";
import sevenUp from "../assets/7Up.jpg";
import sevenUpDiet from "../assets/7UpDiet.jpg";
import mirinda from "../assets/Mirinda.jpg";
import sparklingWater from "../assets/SparklingWater.jpg";
import balkis from "../assets/Balkis.jpg";
import icedTea from "../assets/IcedTea.jpg";

import mayoDip from "../assets/mayodip.jpg";
import honeyMustardDip from "../assets/HoneyMustardDip.jpg";
import ranchDip from "../assets/ranchdip.jpg";
import pestoDip from "../assets/pestodip.jpg";
import cheddarDip from "../assets/cheddardip.jpg";
import cocktailDip from "../assets/cocktaildip.jpg";
import garlicMayoDip from "../assets/garlicmayodip.jpg";
import mayoAvocadoDip from "../assets/MayoAvocadoDip.jpg";

const categories = ["Burgers", "Salad", "Sandwiches","Appetizers", "Beverages", "Dips"];

export const menuItems = {
 Burgers: [
    { type:"Beef", name: "Classic Burger", price: 8.99, img: beefBurger },
    { type:"Beef", name: "Cheese Burger", price: 9.99, img: doubleCheeseBeefBurger },
    { type:"Beef", name: "Mushroom Swiss Burger", price: 8.00, img: mushroomSwissBurger },
    { type:"Beef", name: "BBQ Burger", price: 8.00, img: bbqBurger },
    { type:"Beef", name: "Double Beef Burger", price: 8.00, img: doubleBeefBurger },
    { type:"Beef", name: "Mozzarella Beef Burger", price: 8.00, img: mozzarellaBeefBurger },
    { type:"chicken", name: "Grilled Chicken Burger", price: 6.00, img: grilledChickenBurger },
    { type:"chicken", name: "Spicy Chicken Burger", price: 6.50, img: spicyChickenBurger },
    { type:"chicken", name: "Chicken Club Burger", price: 7.50, img: chickenClubBurger },
    { type:"chicken", name: "Classic Chicken Burger", price: 7.50, img: classicChickenBurger },
    { type:"chicken", name: "BBQ Chicken Burger", price: 7.50, img: bbqChickenBurger },
    { type:"chicken", name: "Honey Mustard Chicken Burger", price: 7.50, img: honeyMustardChickenBurger },
  ],
  Salad: [
    { name: "Caesar Salad", price: 7.5, img: caesarSalad },
    { name: "Greek Salad", price: 6.99, img: greekSalad },
    { name: "Quinoa Salad", price: 6.99, img: quinoaSalad },
    { name: "Chicken Pasta Salad", price: 6.99, img: chickenPastaSalad },
    { name: "Tuna Salad", price: 6.99, img: tunaSalad },
    { name: "All Green Salad", price: 6.99, img: allGreenSalad },
  ],
  Sandwiches: [
    { name: "Club Sandwich", price: 8.5, img: clubSandwich },
    { name: "Grilled Chicken Sandwich", price: 9.0, img: grilledChickenSandwich },
    { name: "Chicken Avocado Sandwich", price: 9.0, img: chickenAvocadoSandwich },
    { name: "Tuna Sandwich", price: 9.0, img: tunaSandwich },
    { name: "BBQ Chicken Sandwich", price: 9.0, img: bbqChickenSandwich },
    { name: "Philly Chicken Sandwich", price: 9.0, img: phillyChickenSandwich },
  ],
  Appetizers: [
    { name: "French Fries", price: 2.0, img: frenchFries },
    { name: "Curly Fries", price: 2.0, img: curlyFries },
    { name: "Wedges", price: 2.0, img: wedges },
    { name: "Chicken Strips", price: 2.0, img: chickenStrips },
    { name: "Wings", price: 2.0, img: wings },
    { name: "Mozzarella sticks", price: 2.0, img: mozzarellaSticks },
  ],
  Beverages: [
    { name: "Pepsi", price: 2.99, img: pepsi },
    { name: "Pepsi Diet", price: 2.99, img: pepsiDiet },
    { name: "7Up", price: 2.99, img: sevenUp },
    { name: "7Up Diet", price: 2.99, img: sevenUpDiet },
    { name: "Mirinda", price: 2.99, img: mirinda },
    { name: "Sparkling Water", price: 2.99, img: sparklingWater },
    { name: "Balkis", price: 3.99, img: balkis },
    { name: "Iced Tea", price: 2.99, img: icedTea },
  ],
  Dips: [
    { name: "Mayo Dip", price: 0.5, img: mayoDip },
    { name: "Honey Mustard Dip", price: 0.7, img: honeyMustardDip },
    { name: "Ranch Dip", price: 0.7, img: ranchDip },
    { name: "Pesto Dip", price: 0.7, img: pestoDip },
    { name: "Cheddar Dip", price: 0.7, img: cheddarDip },
    { name: "Cocktail Dip", price: 0.7, img: cocktailDip },
    { name: "Garlic Mayo Dip", price: 0.7, img: garlicMayoDip },
    { name: "Mayo Avocado Dip", price: 0.7, img: mayoAvocadoDip },
  ],
};

function Menu({ cart, setCart }) {
  const [activeCategory, setActiveCategory] = useState("Burgers");
  const [search, setSearch] = useState("");
  const [burgerType, setBurgerType] = useState("All");
  const [counter, setCounter] = useState({});



   const filteredItems = menuItems[activeCategory]
    .filter((item) =>
      activeCategory === "Burgers" && burgerType !== "All"
        ? item.type.toLowerCase() === burgerType.toLowerCase()
        : true
    )
    .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));

  return (
   <div className="menu-page">
  <h1 className="menu-title">Our Menu</h1>

  <input
    type="text"
    className="menu-search"
    placeholder="Search for a dish..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

 
    <div className="menu-content">
      {/* Sidebar */}
      <div className="menu-sidebar">
        <div className="menu-categories-vertical">
          {categories.map((c) => (
            <button
              key={c}
              className={activeCategory === c ? "active" : ""}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {activeCategory === "Burgers" && (
          <div className="burger-type-buttons-vertical">
            {["All", "Beef", "Chicken"].map((type) => (
              <button
                key={type}
                className={burgerType === type ? "active" : ""}
                onClick={() => setBurgerType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="menu-list-wrapper">
      <div className="menu-list">
        {filteredItems.map((item, i) => (
          <div className="menu-card" key={i}>
            <div className="menu-img">
              <img src={item.img} alt={item.name} />
            </div>
            <div className="menu-info">
              <h3>{item.name}</h3>
              <p>${item.price.toFixed(2)}</p>
              <div className="counter-add">
                <button
                  onClick={() =>
                    setCounter({
                      ...counter,
                      [item.name]: Math.max((counter[item.name] || 0) - 1, 0),
                    })
                  }
                  disabled={!counter[item.name]}
                >
                  -
                </button>

                <span>{counter[item.name] || 0}</span>

                <button
                  onClick={() =>
                    setCounter({
                      ...counter,
                      [item.name]: (counter[item.name] || 0) + 1,
                    })
                  }
                >
                  +
                </button>

                <button
                  className="add-cart-btn"
                  onClick={() => {
                    if (counter[item.name] > 0) {
                      setCart({
                        ...cart,
                        [item.name]:
                          (cart[item.name] || 0) + counter[item.name],
                      });
                      setCounter({ ...counter, [item.name]: 0 });
                    }
                  }}
                >
                  Add to Cart
                </button>
             
             </div>
              
            </div>
          </div>
        ))}
      </div>
      
    </div>
    </div>
  </div>

  


  );
}

export default Menu;