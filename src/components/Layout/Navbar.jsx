import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="navbar">
            <h2>WanderLog</h2>

            <div>
                <Link to="/explore">Explore</Link>

                <Link to="/bucketlist">Bucket List</Link>

                <button onClick={logout}>Logout</button>
            </div>
        </div>
    );
}