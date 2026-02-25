import { createContext, useContext, useState, type ReactNode } from "react";

interface User {
  id: number;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() =>
    JSON.parse(localStorage.getItem("user") || "null"),
  );

  const login = async (email: string, password: string) => {
    // Simulamos login mock
    await new Promise((res) => setTimeout(res, 1000));
    if (email === "test@vitawallet.com" && password === "123456") {
      const user = { id: 1, email };
      setUser(user);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", "mock-jwt-token");
    } else {
      throw new Error("Credenciales incorrectas");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};
