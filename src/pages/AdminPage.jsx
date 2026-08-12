import { useNavigate } from "react-router-dom";

function AdminPage() {
        const navigate = useNavigate();

        const handleLogout = () => {
                localStorage.removeItem("token");
                localStorage.removeItem("role");
                navigate("/");
        };

        return (
                <div className="dashboard-page">

                        <div className="dashboard-card">

                                <div className="dashboard-top">
                                        <div>
                                                <span className="role-badge admin">
                                                        ADMIN
                                                </span>

                                                <h1>Admin Dashboard</h1>

                                                <p>
                                                        Welcome to the Administrator Panel
                                                </p>
                                        </div>

                                        <button
                                                className="logout-button"
                                                onClick={handleLogout}
                                        >
                                                Logout
                                        </button>
                                </div>

                                <div className="dashboard-content">

                                        <div className="welcome-box">
                                                <h2>Admin Access</h2>

                                                <p>
                                                        You are logged in with Administrator
                                                        privileges.
                                                </p>
                                        </div>

                                        <div className="feature-grid">

                                                <div className="feature-card">
                                                        <h3>👥 Users</h3>
                                                        <p>Manage application users.</p>
                                                </div>

                                                <div className="feature-card">
                                                        <h3>⚙️ Settings</h3>
                                                        <p>Manage application settings.</p>
                                                </div>

                                                <div className="feature-card">
                                                        <h3>📊 Analytics</h3>
                                                        <p>View complete system analytics.</p>
                                                </div>

                                                <div className="feature-card">
                                                        <h3>🔐 Security</h3>
                                                        <p>Access restricted resources.</p>
                                                </div>

                                        </div>

                                </div>

                        </div>

                </div>
        );
}

export default AdminPage;