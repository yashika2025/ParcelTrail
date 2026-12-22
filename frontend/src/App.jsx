import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import ResidentDashboard from "./pages/ResidentDashboard";
import SecurityDashboard from "./pages/SecurityDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Redirect homepage to login */}
                <Route
                    path="/"
                    element={<Navigate to="/login" />}
                />

                {/* Login page */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Resident Dashboard */}
                <Route
                    path="/resident"
                    element={
                        <ProtectedRoute allowedRole="resident">
                            <ResidentDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Security Dashboard */}
                <Route
                    path="/security"
                    element={
                        <ProtectedRoute allowedRole="security">
                            <SecurityDashboard />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;