import { useUser } from "../context/UserContext";

function Cart() {
  const { token } = useUser();

  return (
    <div>
      <h2>Carrito</h2>
      <button disabled={!token}>Pagar</button>
    </div>
  );
}

export default Cart;
