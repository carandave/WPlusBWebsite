
import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

import HeroSection from "../../components/public/home/HeroSection";
import AboutSection from "../../components/public/home/AboutSection";
import ServicesSection from "../../components/public/home/ServicesSection";

function Home() {
    const location = useLocation();

    useLayoutEffect(() => {
        if (location.hash === "#services") {
            const section = document.getElementById("services");

            if (section) {
                const top =
                    section.getBoundingClientRect().top + window.scrollY;

                window.scrollTo({
                    top: top - 80,
                    behavior: "instant",
                });
            }
        }
    }, [location.pathname, location.hash]);

    return (
        <>
            <HeroSection />
            <AboutSection />
            <ServicesSection />
        </>
    );
}

export default Home;
