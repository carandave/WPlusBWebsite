
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SuperAdminRoute() {
    const { isSuperAdmin, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#016884] border-t-transparent" />
            </div>
        );
    }

    if (!isSuperAdmin) {
        return <Navigate to="/admin" replace />;
    }

    return <Outlet />;
}
