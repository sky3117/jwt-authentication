import {
        BrowserRouter,
        Routes,
        Route,
} from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";

import LoginPage from "../pages/LoginPage";
import AdminPage from "../pages/AdminPage";
import EditorPage from "../pages/EditorPage";
import ViewerPage from "../pages/ViewerPage";

function Unauthorized() {
        return (
                <div className="page">

                        <div className="access-denied-card">

                                <div className="denied-icon">
                                        🔒
                                </div>

                                <h1>Access Denied</h1>

                                <p>
                                        You are not authorized to access this page.
                                </p>

                                <button
                                        onClick={() => {
                                                window.location.href = "/";
                                        }}
                                >
                                        Back to Login
                                </button>

                        </div>

                </div>
        );
}

function AppRoutes() {
        return (
                <BrowserRouter>

                        <Routes>

                                {/* Login */}
                                <Route
                                        path="/"
                                        element={<LoginPage />}
                                />

                                {/* Admin */}
                                <Route
                                        path="/admin"
                                        element={
                                                <ProtectedRoute allowedRoles={["Admin"]}>
                                                        <AdminPage />
                                                </ProtectedRoute>
                                        }
                                />

                                {/* Editor */}
                                <Route
                                        path="/editor"
                                        element={
                                                <ProtectedRoute allowedRoles={["Editor"]}>
                                                        <EditorPage />
                                                </ProtectedRoute>
                                        }
                                />

                                {/* Viewer */}
                                <Route
                                        path="/viewer"
                                        element={
                                                <ProtectedRoute allowedRoles={["Viewer"]}>
                                                        <ViewerPage />
                                                </ProtectedRoute>
                                        }
                                />

                                {/* Unauthorized */}
                                <Route
                                        path="/unauthorized"
                                        element={<Unauthorized />}
                                />

                        </Routes>

                </BrowserRouter>
        );
}

export default AppRoutes;