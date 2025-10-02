import { createContext, useState, useContext } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [token, setToken] = useState(true); // por defecto true

  const logout = () => setToken(false);
  const login = () => setToken(true);

  return (
    <UserContext.Provider value={{ token, logout, login }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
