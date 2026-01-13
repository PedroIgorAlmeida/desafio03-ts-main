import { Route, Routes, Navigate } from "react-router-dom"
import Conta from "./pages/Conta"
import ContaInfo from "./pages/ContaInfo"
import Home from "./pages/Home"
import UserProfile from "./pages/UserProfile"
import ProtectedRoute from "./components/ProtectedRoute"

const MainRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/conta/:id" element={<Conta />} />
            <Route path="/infoconta" element={<ContaInfo />} />
            
            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/perfil" element={<UserProfile />} />
            </Route>
            
            {/* Redirect to home for any other route */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default MainRoutes
