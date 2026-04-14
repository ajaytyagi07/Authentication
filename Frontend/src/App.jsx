import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Component/Login/Login.jsx";
import Register from "./Component/Register/Register.jsx";
import Dashboard from "./Component/Dashboard/Dashboard.jsx";
import OAuthSuccess from "./Component/OAuthSuccess.jsx";


// Protected Route
function PrivateRoute({ children }) {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/" />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/oauth-success" element={<OAuthSuccess />} />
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