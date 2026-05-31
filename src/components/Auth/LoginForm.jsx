import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginForm() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (
            email === "eve.holt@reqres.in" &&
            password.length > 0
        ) {
            localStorage.setItem("token", "dummy-token");

            navigate("/explore");
        } else {
            setError("Invalid Credentials");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleLogin} className="auth-form">
                <h2>Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>

                {error && (
                    <p style={{ color: "red", marginTop: "10px" }}>
                        {error}
                    </p>
                )}

                <p style={{ marginTop: "15px" }}>
                    Don't have account?{" "}
                    <Link to="/signup">Signup</Link>
                </p>
            </form>
        </div>
    );
}