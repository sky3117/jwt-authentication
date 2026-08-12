import { useNavigate } from "react-router-dom";

function ViewerPage() {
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
                                                <span className="role-badge viewer">
                                                        VIEWER
                                                </span>

                                                <h1>Viewer Dashboard</h1>

                                                <p>
                                                        Welcome to the Viewer Panel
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
                                                <h2>Viewer Access</h2>

                                                <p>
                                                        You can view application information
                                                        and available resources.
                                                </p>
                                        </div>

                                        <div className="feature-grid">

                                                <div className="feature-card">
                                                        <h3>👁️ View Content</h3>
                                                        <p>View available application content.</p>
                                                </div>

                                                <div className="feature-card">
                                                        <h3>📊 View Reports</h3>
                                                        <p>View available reports and data.</p>
                                                </div>

                                        </div>

                                </div>

                        </div>

                </div>
        );
}

export default ViewerPage;