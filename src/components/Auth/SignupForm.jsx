import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function SignupForm() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSignup = (e) => {
        e.preventDefault();

        if (email && password) {
            localStorage.setItem("token", "dummy-token");

            navigate("/explore");
        } else {
            setError("Please fill all fields");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSignup} className="auth-form">
                <h2>Signup</h2>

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

                <button type="submit">Signup</button>

                {error && (
                    <p style={{ color: "red", marginTop: "10px" }}>
                        {error}
                    </p>
                )}

                <p style={{ marginTop: "15px" }}>
                    Already have account?{" "}
                    <Link to="/">Login</Link>
                </p>
            </form>
        </div>
    );
}