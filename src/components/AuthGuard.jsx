import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const AuthGuard = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
};

export default AuthGuard;