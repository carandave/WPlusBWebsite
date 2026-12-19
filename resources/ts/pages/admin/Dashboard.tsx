
import { useQuery } from "@tanstack/react-query";
import {
    Users,
    Newspaper,
    BriefcaseBusiness,
    BookOpen,
    FolderOpen,
    CalendarDays,
    Video,
    Mail,
    MessageSquare,
    UserCog,
    RefreshCw,
} from "lucide-react";

import api from "../../api/api";

interface DashboardStats {
    total_authors: number;
    total_articles: number;
    total_services: number;
    total_books: number;
    total_article_categories: number;
    total_events: number;
    total_videos: number;
    total_subscribers: number;
    total_contact_inquiries: number;
    total_users: number;
}

const dashboardCards = [
    {
        title: "Total Authors",
        key: "total_authors",
        icon: Users,
        path: "/admin/advisors",
    },
    {
        title: "Total Articles",
        key: "total_articles",
        icon: Newspaper,
        path: "/admin/articles",
    },
    {
        title: "Total Services",
        key: "total_services",
        icon: BriefcaseBusiness,
        path: "/admin/services",
    },
    {
        title: "Total Books",
        key: "total_books",
        icon: BookOpen,
        path: "/admin/books",
    },
    {
        title: "Article Categories",
        key: "total_article_categories",
        icon: FolderOpen,
        path: "/admin/article-categories",
    },
    {
        title: "Total Events",
        key: "total_events",
        icon: CalendarDays,
        path: "/admin/events",
    },
    {
        title: "Total Videos",
        key: "total_videos",
        icon: Video,
        path: "/admin/videos",
    },
    {
        title: "Subscribers",
        key: "total_subscribers",
        icon: Mail,
        path: "/admin/subscribers",
    },
    {
        title: "Contact Inquiries",
        key: "total_contact_inquiries",
        icon: MessageSquare,
        path: "/admin/contact-inquiries",
    },
    {
        title: "System Users",
        key: "total_users",
        icon: UserCog,
        path: "/admin/users",
    },
] as const;

export default function Dashboard() {
    const {
        data: stats,
        isLoading,
        isError,
        refetch,
        isFetching,
    } = useQuery<DashboardStats>({
        queryKey: ["admin-dashboard"],
        queryFn: async () => {
            const response = await api.get("/dashboard");
            return response.data.data;
        },
    });

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-[#016884]">
                        Dashboard
                    </h1>
                    <p className="mt-1 text-sm text-[#1c2733]/65">
                        Welcome to the W+B Advisory Group administration panel.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#016884]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#016884] transition hover:bg-[#efefef] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <RefreshCw
                        size={16}
                        className={isFetching ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {/* Error */}
            {isError && (
                <div className="rounded-xl border border-[#c0392b]/20 bg-[#c0392b]/5 p-4">
                    <p className="text-sm font-medium text-[#c0392b]">
                        Unable to load dashboard statistics.
                    </p>
                    <button
                        type="button"
                        onClick={() => refetch()}
                        className="mt-2 text-sm font-semibold text-[#c0392b] underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Statistics */}
            <section>
                <div className="mb-4">
                    <h2 className="text-base font-bold text-[#1c2733]">
                        Content Overview
                    </h2>
                    <p className="mt-1 text-sm text-[#1c2733]/60">
                        Summary of your website content and administration.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
                    {dashboardCards.map((card) => {
                        const Icon = card.icon;
                        const value = stats?.[card.key];

                        return (
                            <div
                                key={card.key}
                                className="rounded-xl border border-[#efefef] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#016884]/10 text-[#016884]">
                                        <Icon size={21} />
                                    </div>

                                    <span className="text-xs font-medium text-[#1c2733]/40">
                                        Overview
                                    </span>
                                </div>

                                <div className="mt-5">
                                    <p className="text-sm font-medium text-[#1c2733]/65">
                                        {card.title}
                                    </p>

                                    <p className="mt-1 text-3xl font-bold tabular-nums text-[#016884]">
                                        {isLoading
                                            ? "..."
                                            : value?.toLocaleString() ?? "—"}
                                    </p>
                                </div>

                                <a
                                    href={card.path}
                                    className="mt-4 inline-block text-xs font-semibold text-[#016884] hover:text-[#c0392b]"
                                >
                                    View details →
                                </a>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Welcome section */}
            <section className="rounded-xl border border-[#016884]/10 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#016884] text-white">
                        <BriefcaseBusiness size={23} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-[#016884]">
                            W+B Advisory Group CMS
                        </h2>
                        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#1c2733]/70">
                            Manage your website content, publications,
                            services, events, subscribers, and customer
                            inquiries from one central administration panel.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
