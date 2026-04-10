import API from "../../api/axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const register = async () => {
        try {
            await API.post("/auth/register", {
                name,
                email,
                password
            });

            alert("Registered Successfully");
            navigate("/");

        } catch (err) {
            if (err.response) {

                if (err.response.status === 409) {
                    alert("User already exists");
                } 
                else if (err.response.status === 400) {
                    alert("All fields are required");
                } 
                else {
                    alert("Something went wrong");
                }

            } else {
                alert("Server error");
            }
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Register</h2>

                <input
                    className="input"
                    placeholder="Name"
                    onChange={e => setName(e.target.value)}
                />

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

                <button className="btn" onClick={register}>
                    Register
                </button>

                <span className="link" onClick={() => navigate("/")}>
                    Already have an account? Login
                </span>
            </div>
        </div>
    );
}

export default Register;