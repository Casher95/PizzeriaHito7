import { Link } from "react-router-dom";

function CardPizza({ pizza }) {
  return (
    <div className="card">
      <img src={pizza.img} alt={pizza.name} width={150} />
      <h3>{pizza.name}</h3>
      <p>{pizza.desc}</p>
      <p><b>Precio:</b> ${pizza.price}</p>
      <Link to={`/pizza/${pizza.id}`}>
        <button>Ver más</button>
      </Link>
    </div>
  );
}

export default CardPizza;
