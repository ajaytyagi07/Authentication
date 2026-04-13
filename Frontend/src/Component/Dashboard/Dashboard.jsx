import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Dashboard() {

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first");
            navigate("/");
        }
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="dashboard-container">

            {/* Navbar */}
            <nav className="navbar">
                <h3 className="logo">LTC</h3>
                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
            </nav>

            {/* Center Message */}
            <div className="center-content">
                <h2>Welcome!</h2>
                <p>You are logged in successfully.</p>
            </div>

        </div>
    );
}

export default Dashboard;