import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Component/Login/Login.jsx";
import Register from "./Component/Register/Register.jsx";
import Dashboard from "./Component/Dashboard/Dashboard.jsx";

// Protected Route
function PrivateRoute({ children }) {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/" />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Login Page */}
                <Route path="/" element={<Login />} />

                {/* Register Page */}
                <Route path="/register" element={<Register />} />

                {/* Protected Dashboard */}
                <Route
                    path="/dashboard"
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;