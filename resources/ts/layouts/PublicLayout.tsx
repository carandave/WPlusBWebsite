
import { Outlet } from "react-router-dom";

export default function PublicLayout() {
    return (
        <div className="min-h-screen bg-white text-[#1c2733] antialiased">
            {/* Public Website Header */}
            <header>
                {/* Add public navigation here */}
            </header>

            <main className="min-h-[70vh]">
                <Outlet />
            </main>

            {/* Public Website Footer */}
            <footer>
                {/* Add public footer here */}
            </footer>
        </div>
    );
}
