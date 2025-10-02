import { useUser } from "../context/UserContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const { token, login } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  return (
    <div>
      <h2>Login</h2>
      <button onClick={login}>Simular Login</button>
    </div>
  );
}

export default Login;
