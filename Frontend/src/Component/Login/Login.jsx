import API from "../../api/axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const login = async () => {
        try {
            const res = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", res.data);
            alert("Login success");
            navigate("/dashboard");

        } catch (err) {
            if (err.response) {
                const message = err.response.data;

                if (message === "User not found") {
                    alert("No user found");
                } 
                else if (message === "Invalid credentials") {
                    alert("Invalid credentials");
                } 
                else {
                    alert("Something went wrong");
                }

            } else {
                alert("Server not responding");
            }
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Login</h2>

                <input
                    className="input"
                    placeholder="Email"
                    onChange={e => setEmail(e.target.value)}
                />

                <input
                    className="input"
                    type="password"
                    placeholder="Password"
                    onChange={e => setPassword(e.target.value)}
                />

                <button className="btn" onClick={login}>
                    Login
                </button>

                <span className="link" onClick={() => navigate("/register")}>
                    Don't have an account? Register
                </span>
            </div>
        </div>
    );
}

export default Login;