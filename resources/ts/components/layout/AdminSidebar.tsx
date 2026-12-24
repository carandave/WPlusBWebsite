
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    UserRound,
    BookOpen,
    BriefcaseBusiness,
    FolderOpen,
    Newspaper,
    CalendarDays,
    Video,
    Mail,
    MessageSquare,
    PanelLeftClose,
    PanelLeftOpen,
    Globe,
    X,
    Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { useSidebar } from "../../context/SidebarContext";
import WBLogo from "../../../../storage/app/public/assets/wblogo.png";
import { useAuth } from "../../context/AuthContext";

interface NavigationItem {
    name: string;
    path: string;
    icon: LucideIcon;
    end?: boolean;
}

interface NavigationGroup {
    title: string;
    items: NavigationItem[];
}

const navigation: NavigationGroup[] = [
    {
        title: "WORKSPACE",
        items: [
            {
                name: "Dashboard",
                path: "/admin",
                icon: LayoutDashboard,
                end: true,
            },
        ],
    },
    {
        title: "CONTENT MANAGEMENT",
        items: [
            { name: "Advisors", path: "/admin/advisors", icon: UserRound },
            { name: "Books", path: "/admin/books", icon: BookOpen },
            { name: "Services", path: "/admin/services", icon: BriefcaseBusiness },
            {
                name: "Article Categories",
                path: "/admin/article-categories",
                icon: FolderOpen,
            },
            { name: "Articles", path: "/admin/articles", icon: Newspaper },
            { name: "Events", path: "/admin/events", icon: CalendarDays },
            { name: "Videos", path: "/admin/videos", icon: Video },
        ],
    },
    {
        title: "COMMUNICATION",
        items: [
            { name: "Subscribers", path: "/admin/subscribers", icon: Mail },
            {
                name: "Contact Inquiries",
                path: "/admin/contact-inquiries",
                icon: MessageSquare,
            },
        ],
    },
    {
        title: "SYSTEM",
        items: [
            { name: "Users", path: "/admin/users", icon: Users },
        ],
    },
];

export default function AdminSidebar() {
    const { user } = useAuth();

    const isSuperAdmin = user?.role === "super_admin";

    const {
        isCollapsed,
        isMobileOpen,
        toggleSidebar,
        setMobileOpen,
    } = useSidebar();

    const expanded = !isCollapsed || isMobileOpen;

    const visibleNavigation = navigation
        .map((group) => ({
            ...group,
            items: group.items.filter(
                (item) =>
                    item.path !== "/admin/users" || isSuperAdmin
            ),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <>
            {isMobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation overlay"
                    className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col
                    bg-[#102d38] text-white shadow-2xl shadow-slate-950/10
                    transition-all duration-300 ease-in-out
                    lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
                    ${isCollapsed ? "lg:w-[84px]" : "lg:w-[270px]"}
                    ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                `}
            >
                {/* Brand */}
                <div className="flex h-[84px] shrink-0 items-center justify-between border-b border-white/10 px-5">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-lg shadow-black/20">
                            <img
                                src={WBLogo}
                                alt="W+B Advisory"
                                className="h-full w-full object-contain"
                            />
                        </div>

                        {expanded && (
                            <div className="min-w-0">
                                <h1 className="truncate text-sm font-bold tracking-wide text-white">
                                    W+B ADVISORY
                                </h1>
                                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/45">
                                    Administration
                                </p>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-2 text-white/60 transition hover:bg-white/10 hover:text-white lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={19} />
                    </button>

                    <button
                        type="button"
                        onClick={toggleSidebar}
                        className="hidden rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white lg:block"
                        aria-label="Toggle sidebar"
                    >
                        {isCollapsed ? (
                            <PanelLeftOpen size={18} />
                        ) : (
                            <PanelLeftClose size={18} />
                        )}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-8 overflow-y-auto px-3 py-7">
                    {visibleNavigation.map((group) => (
                        <div key={group.title}>
                            {expanded && (
                                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#75b8c0]/70">
                                    {group.title}
                                </p>
                            )}

                            <div className="space-y-1.5">
                                {group.items.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            end={item.end}
                                            onClick={() => setMobileOpen(false)}
                                            title={!expanded ? item.name : undefined}
                                            className={({ isActive }) => `
                                                group relative flex items-center gap-3 rounded-xl
                                                px-3 py-3 text-[13px] font-medium
                                                transition-all duration-200
                                                ${!expanded ? "justify-center" : ""}
                                                ${
                                                    isActive
                                                        ? "bg-[#0c8292] text-white shadow-lg shadow-black/15"
                                                        : "text-white/65 hover:bg-white/[0.07] hover:text-white"
                                                }
                                            `}
                                        >
                                            <Icon
                                                size={19}
                                                strokeWidth={1.8}
                                                className="shrink-0"
                                            />

                                            {expanded && (
                                                <span className="truncate">
                                                    {item.name}
                                                </span>
                                            )}

                                            {expanded && (
                                                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white opacity-0 group-[.active]:opacity-100" />
                                            )}
                                        </NavLink>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Bottom card */}
                <div className="shrink-0 border-t border-white/10 p-3">
                    {expanded && (
                        <div className="mb-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                            <div className="mb-3 flex items-center gap-2 text-[#75c8ce]">
                                <Sparkles size={15} />
                                <span className="text-[10px] font-bold uppercase tracking-wider">
                                    W+B Workspace
                                </span>
                            </div>

                            <p className="text-xs leading-relaxed text-white/55">
                                Manage your website content and keep your digital presence up to date.
                            </p>
                        </div>
                    )}

                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                        title={!expanded ? "View public website" : undefined}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#8ed3d6] transition hover:bg-white/[0.07] hover:text-white ${
                            !expanded ? "justify-center" : ""
                        }`}
                    >
                        <Globe size={19} className="shrink-0" />
                        {expanded && <span>View Website</span>}
                    </a>
                </div>
            </aside>
        </>
    );
}
