import { useEffect, useState } from "react";
import CardPizza from "../components/CardPizza";

function Home() {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    fetch("/api/pizzas.json")
      .then(res => res.json())
      .then(data => setPizzas(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>🍕 Bienvenido a Pizzería Mamma Mía</h1>
      <div className="grid">
        {pizzas.map(pizza => (
          <CardPizza key={pizza.id} pizza={pizza} />
        ))}
      </div>
    </div>
  );
}

export default Home;
