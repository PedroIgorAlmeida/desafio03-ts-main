import { Navigate, Outlet } from "react-router-dom";
import { isUserLoggedIn } from "../services/storage";

const ProtectedRoute = () => {
    const isAuth = isUserLoggedIn();
    
    return isAuth ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
