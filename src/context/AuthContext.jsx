import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContextValue";
import { auth } from "../firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { signupUser, loginUser, logoutUser } from "../services/authService";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const signup = (email, password) => signupUser(email, password);
  const login = (email, password) => loginUser(email, password);
  const logout = () => logoutUser();

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};