
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
    Menu,
    ChevronDown,
    LogOut,
    UserRound,
    // Settings,
    Home,
    PanelTop,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useSidebar } from "../../context/SidebarContext";

const pageTitles: Record<string, string> = {
    "/admin": "Dashboard",
    "/admin/authors": "Authors",
    "/admin/books": "Books",
    "/admin/services": "Services",
    "/admin/article-categories": "Article Categories",
    "/admin/articles": "Articles",
    "/admin/events": "Events",
    "/admin/videos": "Videos",
    "/admin/subscribers": "Subscribers",
    "/admin/contact-inquiries": "Contact Inquiries",
    "/admin/users": "Users",
    "/admin/my-profile": "My Profile",
};

export default function AdminHeader() {
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const { user, logout } = useAuth();
    const { setMobileOpen } = useSidebar();

    const navigate = useNavigate();
    const location = useLocation();

    const currentPage = pageTitles[location.pathname] ?? "Admin Panel";

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Logout request failed:", error);
        } finally {
            setIsProfileOpen(false);
            navigate("/login", { replace: true });
        }
    };

    const handleMyProfile = () => {
        setIsProfileOpen(false);
        navigate("/admin/my-profile");
    };

    const initials =
        user?.name
            ?.split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase() || "AD";

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
            <div className="flex h-[76px] items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Left */}
                <div className="flex min-w-0 items-center gap-4">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:border-[#016884]/30 hover:bg-[#016884]/5 hover:text-[#016884] lg:hidden"
                        aria-label="Open navigation"
                    >
                        <Menu size={19} />
                    </button>

                    <div className="min-w-0">
                        <div className="mb-1 hidden items-center gap-1.5 text-[11px] font-medium text-slate-400 sm:flex">
                            <Home size={12} />
                            <span>Administration</span>
                            <span className="px-1 text-slate-300">/</span>
                            <span className="text-[#016884]">
                                {currentPage}
                            </span>
                        </div>

                        <h2 className="truncate text-lg font-bold tracking-tight text-[#173b48] sm:text-xl">
                            {currentPage}
                        </h2>
                    </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2 sm:gap-4">
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-[#016884]/30 hover:bg-[#016884]/5 hover:text-[#016884] md:flex"
                    >
                        <PanelTop size={15} />
                        Visit Website
                    </a>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() =>
                                setIsProfileOpen((previous) => !previous)
                            }
                            className={`flex items-center gap-2 rounded-xl p-1.5 pr-2 transition ${
                                isProfileOpen
                                    ? "bg-slate-100"
                                    : "hover:bg-slate-50"
                            }`}
                            aria-expanded={isProfileOpen}
                            aria-label="Open profile menu"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#016884] to-[#0c8292] text-xs font-bold text-white shadow-md shadow-[#016884]/15">
                                {initials}
                            </div>

                            <div className="hidden text-left sm:block">
                                <p className="max-w-[140px] truncate text-xs font-bold text-slate-700">
                                    {user?.name ?? "Administrator"}
                                </p>

                                <p className="mt-0.5 text-[10px] capitalize text-slate-400">
                                    {user?.role?.replace("_", " ") ?? "Admin"}
                                </p>
                            </div>

                            <ChevronDown
                                size={15}
                                className={`hidden text-slate-400 transition-transform sm:block ${
                                    isProfileOpen ? "rotate-180" : ""
                                }`}
                            />
                        </button>

                        {isProfileOpen && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Close profile menu"
                                    className="fixed inset-0 z-40 cursor-default"
                                    onClick={() => setIsProfileOpen(false)}
                                />

                                <div className="absolute right-0 top-full z-50 mt-3 w-[270px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
                                    {/* Profile Information */}
                                    <div className="bg-gradient-to-br from-[#102d38] to-[#016884] px-5 py-5 text-white">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-sm font-bold">
                                                {initials}
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-bold">
                                                    {user?.name ?? "Administrator"}
                                                </p>

                                                <p className="mt-1 truncate text-xs text-white/60">
                                                    {user?.email}
                                                </p>

                                                <p className="mt-1 text-[10px] capitalize text-white/50">
                                                    {user?.role?.replace("_", " ")}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Menu Items */}
                                    <div className="p-2">
                                        <button
                                            type="button"
                                            onClick={handleMyProfile}
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-[#016884]"
                                        >
                                            <UserRound size={17} />
                                            My Profile
                                        </button>

                                        {/* <button
                                            type="button"
                                            onClick={() =>
                                                setIsProfileOpen(false)
                                            }
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-[#016884]"
                                        >
                                            <Settings size={17} />
                                            Settings
                                        </button> */}

                                        <div className="my-2 border-t border-slate-100" />

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#c0392b] transition hover:bg-red-50"
                                        >
                                            <LogOut size={17} />
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
