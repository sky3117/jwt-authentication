import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "../App.css";

function LoginPage() {
        const navigate = useNavigate();

        const [username, setUsername] = useState("");
        const [password, setPassword] = useState("");
        const [role, setRole] = useState("Admin");
        const [error, setError] = useState("");

        const handleLogin = (e) => {
                e.preventDefault();
                setError("");

                if (username !== "admin" || password !== "12345") {
                        setError("Invalid username or password");
                        return;
                }

                // Create simulated JWT
                const header = btoa(
                        JSON.stringify({
                                alg: "HS256",
                                typ: "JWT",
                        })
                );

                const payload = btoa(
                        JSON.stringify({
                                username,
                                role,
                                iat: Date.now(),
                        })
                );

                const signature = btoa("secure-signature");

                const fakeToken = `${header}.${payload}.${signature}`;

                // Store authentication data
                localStorage.setItem("token", fakeToken);
                localStorage.setItem("role", role);

                // Decode JWT
                const decodedUser = jwtDecode(fakeToken);

                // Redirect according to role
                if (decodedUser.role === "Admin") {
                        navigate("/admin");
                } else if (decodedUser.role === "Editor") {
                        navigate("/editor");
                } else {
                        navigate("/viewer");
                }
        };

        return (
                <div className="login-page">
                        <div className="login-container">

                                {/* Header */}
                                <div className="login-header">
                                        <h1>JWT Authentication</h1>

                                        <p>Experiment 1.3.1 & 1.3.2</p>

                                        <span>
                                                Secure Authentication & Role-Based Access Control
                                        </span>
                                </div>

                                {/* Login Card */}
                                <form className="login-card" onSubmit={handleLogin}>

                                        <h2>Welcome Back</h2>

                                        <p className="login-subtitle">
                                                Login to access your dashboard
                                        </p>

                                        {/* Username */}
                                        <label>Username</label>

                                        <input
                                                type="text"
                                                placeholder="Enter username"
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                        />

                                        {/* Password */}
                                        <label>Password</label>

                                        <input
                                                type="password"
                                                placeholder="Enter password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                        />

                                        {/* Role */}
                                        <label>Select Role</label>

                                        <select
                                                value={role}
                                                onChange={(e) => setRole(e.target.value)}
                                        >
                                                <option value="Admin">Admin</option>
                                                <option value="Editor">Editor</option>
                                                <option value="Viewer">Viewer</option>
                                        </select>

                                        {/* Error */}
                                        {error && (
                                                <p className="error">
                                                        {error}
                                                </p>
                                        )}

                                        {/* Login Button */}
                                        <button
                                                type="submit"
                                                className="login-button"
                                        >
                                                Login as {role}
                                        </button>

                                        {/* Demo Credentials */}
                                        <div className="demo-box">
                                                <h3>Demo Credentials</h3>

                                                <p>
                                                        Username: <strong>admin</strong>
                                                </p>

                                                <p>
                                                        Password: <strong>12345</strong>
                                                </p>

                                                <p>
                                                        Select any role to test RBAC.
                                                </p>
                                        </div>

                                </form>

                                {/* Experiment Information */}
                                <div className="experiment-info">

                                        <div>
                                                <strong>1.3.1</strong>
                                                <span>JWT Authentication</span>
                                        </div>

                                        <div>
                                                <strong>1.3.2</strong>
                                                <span>Role-Based Access Control</span>
                                        </div>

                                </div>

                        </div>
                </div>
        );
}

export default LoginPage;