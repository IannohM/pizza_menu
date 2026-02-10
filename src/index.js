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
  const pizzas = pizzaData;
  const numPizzas = pizzas.length;

  return (
    <div className="menu">
      <h2>our menu</h2>

      {numPizzas > 0 ? (
        <>
          <p>
            Authentic Italian cuisine: 6 creative dishes, all baked in our stone
            oven, all organic, and all utterly delicious.
          </p>
          <ul className="pizzas">
            {/* {pizzaData.map((pizza) => (
          <Pizza
          name={pizza.name}
          ingredient={pizza.ingredients}
          image={pizza.photoName}
          price={pizza.price}
          />
          ))} */}

            {pizzaData.map((pizza) => (
              <Pizza pizzaObj={pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        <div className="not-found">
          <div className="not-found-content">
            <img
              src="IMG/no_item_found.jpg"
              alt="No pizzas found"
              className="not-found-image"
            />
            <h2 className="not-found-title">
              We're still working on our menu. Please come back later
            </h2>
          </div>

          <div className="not-found-decor">🍕✨🍕</div>
        </div>
      )}
    </div>
  );
}

function Pizza({ pizzaObj }) {
  // Destructuring
  const { photoName, name, ingredients, price, soldOut } = pizzaObj;
  console.log(pizzaObj);
  // const unavailabe = soldOut;

  //~ Display all pizzas
  // if(pizzaObj.soldOut) return null

  return (
    <li className={`pizza ${soldOut ? 'sold-out' : ''}`}>
      <img src={photoName} alt={pizzaObj.name} />
      <div>
        <h2>{name}</h2>
        <p>{ingredients}</p>
        <span className="price">
          {soldOut ? "Sold Out" : `Price: $ ${price}`}
        </span>

        {/* //~ OR */}
        {/* {soldOut ? (
          <span className="sold-out">Sold Out</span>
        ) : (
          <span className="price">price: ${price}</span>
        )} */}
      </div>
    </li>
  );

  //~ Display only the available pizzas using Ternary
  // return (
  //   <ul className="pizza-card">
  //     {!unavailabe ? (
  //       <li className="pizza">
  //         <img src={photoName} alt={name} />
  //         <div>
  //           <h2>{name}</h2>
  //           <p>{ingredients}</p>
  //           <p>{soldOut}
  //             Price: <span className="price">${price}</span>
  //           </p>
  //         </div>
  //       </li>
  //     ) : null}
  //   </ul>
  // );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 23;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;
  return (
    <div>
      <footer className="footer">
        {isOpen ? (
          <div className="order">
            <p>
              Were are open until <b>{closeHour}:00</b>. Come vist us or order
              online
            </p>
            <button className="btn">Oder</button>
          </div>
        ) : (
          <p>
            We're happy to welcome you between {openHour}:00 and {closeHour}
            :00{" "}
          </p>
        )}
      </footer>
    </div>
  );
}

const root = ReactDom.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
