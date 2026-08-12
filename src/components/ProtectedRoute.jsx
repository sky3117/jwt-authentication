import { Navigate } from "react-router-dom";

function ProtectedRoute({ allowedRoles, children }) {
        const token = localStorage.getItem("token");
        const userRole = localStorage.getItem("role");

        // User is not logged in
        if (!token) {
                return <Navigate to="/" replace />;
        }

        // User does not have permission
        if (!allowedRoles.includes(userRole)) {
                return <Navigate to="/unauthorized" replace />;
        }

        return children;
}

export default ProtectedRoute;