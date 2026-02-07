import React from "react";
import ReactDom from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="header">
      <h1>Fast React Pizza </h1>;
    </div>
  );
}

function Menu() {
  return (
    <div className="menu">
      <h2>our menu</h2>
      <Pizza
        name="Pizza Spinaci"
        ingredient="omato, mozarella, spinach, and ricotta cheese"
        image="pizzas/spinaci.jpg"
        price={12}
      />
    </div>
  );
}

function Pizza(props) {
  console.log(props);

  return (
    <div className="pizzas">
      <div className="pizza">
        <img src={props.image} alt={props.name} />
        <div>
          <h2>{props.name}</h2>
          <p>{props.ingredient}</p>
          <p>
            Price: <span className="price">${props.price}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  //   if () {
  //    console.log()
  //    ;
  //   } else {
  //     alert("Sorry we are currently closed");
  //   }
  return (
    <div>
      <footer className="footer">
        {new Date().toLocaleTimeString()}We are currentlly open
      </footer>
      ;
    </div>
  );
}

const root = ReactDom.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
