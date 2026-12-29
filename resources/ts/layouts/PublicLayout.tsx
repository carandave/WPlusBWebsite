
import { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navigation = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Advisors", path: "/advisors" },
    { label: "Resources", path: "/articles" },
    { label: "Contact Us", path: "/contact" },
];

export default function PublicLayout() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const location = useLocation();
    const isHome = location.pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const transparentHeader = isHome && !isScrolled;

    return (
        <div className="public-site min-h-screen">

            {/* HEADER */}
            <header
                className={`z-50 w-full transition-all duration-300 ${
                    isHome
                        ? isScrolled
                            ? "fixed top-0 bg-white shadow-md"
                            : "absolute top-0 bg-transparent"
                        : "sticky top-0 bg-white shadow-sm"
                }`}
            >
                <div className="wb-container">
                    <div className="flex h-20 items-center justify-between">

                        {/* LOGO */}
                        <Link to="/" className="flex items-center">
                            <img
                                src="/storage/assets/wblogo.png"
                                alt="W+B Advisory Group"
                                className="h-12 w-auto object-contain"
                            />
                        </Link>

                        {/* DESKTOP NAVIGATION */}
                        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
                            {navigation.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`text-[15px] font-semibold transition-colors ${
                                        location.pathname === item.path
                                            ? transparentHeader
                                                ? "text-white"
                                                : "text-[#016884]"
                                            : transparentHeader
                                                ? "text-white hover:text-white/75"
                                                : "text-[#1c2733] hover:text-[#016884]"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        {/* MOBILE MENU BUTTON */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className={`lg:hidden ${
                                transparentHeader
                                    ? "text-white"
                                    : "text-[#016884]"
                            }`}
                            aria-label="Toggle navigation"
                            aria-expanded={mobileMenuOpen}
                        >
                            {mobileMenuOpen ? (
                                <X size={26} />
                            ) : (
                                <Menu size={26} />
                            )}
                        </button>
                    </div>
                </div>

                {/* MOBILE NAVIGATION */}
                {mobileMenuOpen && (
                    <nav className="border-t border-gray-100 bg-white px-6 py-5 shadow-lg lg:hidden">
                        <div className="flex flex-col gap-4">
                            {navigation.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`font-semibold transition-colors ${
                                        location.pathname === item.path
                                            ? "text-[#016884]"
                                            : "text-[#1c2733] hover:text-[#016884]"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    </nav>
                )}
            </header>

            {/* MAIN CONTENT */}
            <main>
                <Outlet />
            </main>

            {/* FOOTER */}
            <footer className="bg-[#1c2733] text-white">
                <div className="wb-container py-12">
                    <div className="grid gap-10 md:grid-cols-3">

                        <div>
                            <img
                                src="/storage/assets/wblogo.png"
                                alt="W+B Advisory Group"
                                className="mb-5 h-14 w-auto brightness-0 invert"
                            />

                            <p className="max-w-sm text-sm leading-relaxed text-gray-300">
                                Expertise Built on Experience.
                                Helping businesses build stronger
                                foundations and sustainable futures.
                            </p>
                        </div>

                        <div>
                            <h3 className="mb-5 text-xl text-white">
                                Quick Links
                            </h3>

                            <div className="flex flex-col gap-3 text-sm text-gray-300">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className="transition hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-5 text-xl text-white">
                                Get in Touch
                            </h3>

                            <p className="text-sm leading-relaxed text-gray-300">
                                Let us help you strengthen your business
                                and prepare for the future.
                            </p>

                            <Link to="/contact" className="wb-button mt-5">
                                Let's Work Together
                            </Link>
                        </div>

                    </div>
                </div>

                <div className="border-t border-white/10">
                    <div className="wb-container flex flex-col justify-between gap-3 py-5 text-xs text-gray-300 sm:flex-row">
                        <p>
                            © {new Date().getFullYear()} W+B Advisory Group.
                            All Rights Reserved.
                        </p>

                        <span>Privacy Policy</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
