
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/layout/AdminSidebar";
import AdminHeader from "../components/layout/AdminHeader";

export default function AdminLayout() {
    return (
        <div className="min-h-screen bg-[#f4f7f9] text-[#1c2733]">
            <div className="flex min-h-screen">
                <AdminSidebar />

                <div className="flex min-w-0 flex-1 flex-col">
                    <AdminHeader />

                    <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                        <div className="mx-auto w-full max-w-[1600px]">
                            <Outlet />
                        </div>
                    </main>

                    <footer className="border-t border-slate-200/80 bg-white px-6 py-4">
                        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-1 text-xs text-slate-400 sm:flex-row">
                            <span>© {new Date().getFullYear()} W+B Advisory Group</span>
                            <span>Content Management System</span>
                        </div>
                    </footer>
                </div>
            </div>
        </div>
    );
}
