
import { createBrowserRouter } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/public/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/admin/Dashboard";
import Authors from "./pages/admin/Authors";
import Books from "./pages/admin/Books";
import Services from "./pages/admin/Services";
import ArticleCategories from "./pages/admin/ArticleCategories";
import Articles from "./pages/admin/Articles";
import Events from "./pages/admin/Events";
import Videos from "./pages/admin/Videos";

const router = createBrowserRouter([
    // PUBLIC WEBSITE
    {
        path: "/",
        element: <PublicLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
        ],
    },

    // ADMIN LOGIN
    {
        path: "/login",
        element: <Login />,
    },

    // ADMIN DASHBOARD
    {
        path: "/admin",
        element: <ProtectedRoute />,
        children: [
            {
                element: <AdminLayout />,
                children: [
                    {
                        index: true,
                        element: <Dashboard />,
                    },
                    { 
                        path: "advisors", 
                        element: <Authors /> 
                    },
                    { 
                        path: "books", 
                        element: <Books /> 
                    },
                    { 
                        path: "services", 
                        element: <Services /> 
                    },
                    {
                        path: "article-categories",
                        element: <ArticleCategories />,
                    },

                    {
                        path: "articles",
                        element: <Articles />,
                    },
                    {
                        path: "events",
                        element: <Events />,
                    },
                    {
                        path: "videos",
                        element: <Videos />,
                    },
                ],
            },
        ],
    },
]);

export default router;
