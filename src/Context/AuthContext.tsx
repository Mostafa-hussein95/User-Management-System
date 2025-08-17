import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState, type ReactNode } from "react";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  birthDate: string;
  image: string;
}
interface AuthContextType {
  userData: User | null;
  saveUserData: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthContextProvProps {
  children: ReactNode;
}

export default function AuthContextProvider({ children }: AuthContextProvProps) {
  const [userData, setUserData] = useState<User | null>(null);

  const saveUserData = () => {
    const encodedToken = localStorage.getItem("userToken");

    if (encodedToken) {
      try {
        const decodedUser: User = jwtDecode<User>(encodedToken);
        setUserData(decodedUser);
      } catch (error) {
        console.error("Invalid token", error);
        setUserData(null);
      }
    }
  };

  // أول ما الصفحة تفتح أو يتغير التوكن
  useEffect(() => {
    if (localStorage.getItem("userToken")) {
    saveUserData();
    }
  }, []);

  return (
    <AuthContext.Provider value={{ userData, saveUserData }}>
      {children}
    </AuthContext.Provider>
  );
  
}
export { AuthContext };