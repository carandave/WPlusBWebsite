
import React from "react";
import ReactDOM from "react-dom/client";

import { RouterProvider } from "react-router-dom";
import router from "./router";

import QueryProvider from "./providers/QueryProviders";
import { AuthProvider } from "./context/AuthContext";
import { SidebarProvider } from "./context/SidebarContext";
import { ModalProvider } from "./context/ModalContext";
import Toaster from "./components/ui/Toaster";

import "./../css/app.css";

ReactDOM.createRoot(
    document.getElementById("root")!
).render(
    <React.StrictMode>
        <QueryProvider>
            <AuthProvider>
                <SidebarProvider>
                    <ModalProvider>
                        <RouterProvider router={router} />
                        <Toaster />
                    </ModalProvider>
                </SidebarProvider>
            </AuthProvider>
        </QueryProvider>
    </React.StrictMode>
);
