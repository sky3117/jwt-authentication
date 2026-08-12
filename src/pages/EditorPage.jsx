import { useNavigate } from "react-router-dom";

function EditorPage() {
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
                                                <span className="role-badge editor">
                                                        EDITOR
                                                </span>

                                                <h1>Editor Dashboard</h1>

                                                <p>
                                                        Welcome to the Editor Panel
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
                                                <h2>Editor Access</h2>

                                                <p>
                                                        You can create and modify application
                                                        content.
                                                </p>
                                        </div>

                                        <div className="feature-grid">

                                                <div className="feature-card">
                                                        <h3>✏️ Edit Content</h3>
                                                        <p>Modify existing content.</p>
                                                </div>

                                                <div className="feature-card">
                                                        <h3>➕ Create Content</h3>
                                                        <p>Create new application content.</p>
                                                </div>

                                                <div className="feature-card">
                                                        <h3>📝 Manage Posts</h3>
                                                        <p>Manage published posts.</p>
                                                </div>

                                        </div>

                                </div>

                        </div>

                </div>
        );
}

export default EditorPage;