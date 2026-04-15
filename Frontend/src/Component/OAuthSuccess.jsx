import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

function OAuthSuccess() {

    const navigate = useNavigate();
    const hasRun = useRef(false);

    useEffect(() => {

        if (hasRun.current) return;
        hasRun.current = true;

        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");

        if (token) {
            localStorage.setItem("token", token);

            window.history.replaceState({}, document.title, "/oauth-success");

            alert("Login Successfully");
            navigate("/dashboard");

        } else {
            alert("Login failed"); -
                navigate("/");
        }

    }, []);

}

export default OAuthSuccess;