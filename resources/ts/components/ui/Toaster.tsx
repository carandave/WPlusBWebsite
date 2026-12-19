
import { Toaster as HotToaster } from "react-hot-toast";

export default function Toaster() {
    return (
        <HotToaster
            position="top-right"
            reverseOrder={false}
            gutter={10}
            toastOptions={{
                duration: 3500,
                style: {
                    background: "#ffffff",
                    color: "#334155",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    padding: "14px 16px",
                    fontSize: "13px",
                    fontWeight: 500,
                    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
                },
                success: {
                    duration: 3500,
                    iconTheme: {
                        primary: "#278568",
                        secondary: "#ffffff",
                    },
                },
                error: {
                    duration: 4500,
                    iconTheme: {
                        primary: "#c45151",
                        secondary: "#ffffff",
                    },
                },
                loading: {
                    duration: Infinity,
                },
            }}
        />
    );
}
