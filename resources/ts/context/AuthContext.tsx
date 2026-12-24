
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import api from "../api/api";

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: "admin" | "super_admin";
    is_active: boolean;
}

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isAdmin: boolean;
    isSuperAdmin: boolean;
    setSession: (token: string, user: AuthUser) => void;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem("auth_token")
    );

    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            if (!token) {
                setUser(null);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);

            try {
                const response = await api.get("/me");
                const authenticatedUser = response.data.data;

                if (
                    !authenticatedUser.is_active ||
                    !["admin", "super_admin"].includes(
                        authenticatedUser.role
                    )
                ) {
                    throw new Error("Unauthorized account.");
                }

                setUser(authenticatedUser);
            } catch {
                localStorage.removeItem("auth_token");
                setToken(null);
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        };

        initializeAuth();
    }, [token]);

    const setSession = (newToken: string, newUser: AuthUser) => {
        localStorage.setItem("auth_token", newToken);
        setToken(newToken);
        setUser(newUser);
        setIsLoading(false);
    };

    const logout = async () => {
        try {
            await api.post("/logout");
        } finally {
            localStorage.removeItem("auth_token");
            setToken(null);
            setUser(null);
        }
    };

    const isAdmin = user?.role === "admin";
    const isSuperAdmin = user?.role === "super_admin";

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!token && !!user,
                isLoading,
                isAdmin,
                isSuperAdmin,
                setSession,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}
