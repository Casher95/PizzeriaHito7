import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Pizza() {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    fetch(`/api/pizzas/${id}`)
      .then(res => res.json())
      .then(data => setPizza(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!pizza) return <p>Cargando...</p>;

  return (
    <div>
      <h2>{pizza.name}</h2>
      <img src={pizza.img} alt={pizza.name} width={200} />
      <p>{pizza.desc}</p>
      <p><b>Precio:</b> ${pizza.price}</p>
    </div>
  );
}

export default Pizza;
