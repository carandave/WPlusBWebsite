
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
    return (
        <section className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#00465a] sm:min-h-[650px] lg:min-h-[720px] xl:min-h-[780px]">

            {/* BACKGROUND VIDEO */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full scale-x-[-1] object-cover object-center"
            >
                <source
                    src="/storage/assets/homebannervideo.mp4"
                    type="video/mp4"
                />
            </video>

            {/* GENERAL OVERLAY */}
            <div className="absolute inset-0 bg-[#003e52]/25" />

            {/* TEXT GRADIENT */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#003e52]/85 via-[#003e52]/35 to-transparent" />

            {/* HERO CONTENT */}
            <div className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-7xl items-center justify-end px-5 py-16 sm:min-h-[650px] sm:px-8 lg:min-h-[720px] lg:px-12 xl:min-h-[780px]">

                <div className="ml-auto w-full max-w-[580px] py-10 text-white sm:py-12 lg:pl-20">

                    {/* MAIN HEADING */}
                    <h1 className="hero-title font-display text-[clamp(2.25rem,6vw,4.166rem)] leading-[1.08] font-[var(--wb-heading-font)]">
                        Save a
                        <br />
                        <span className="italic">
                            Family Business.
                        </span>
                        <br />
                        Save a
                        <br />
                        <span className="italic">
                            Thousand Lives.
                        </span>
                    </h1>

                    {/* SUBTITLE */}
                    <p className="mt-5 text-base text-white sm:mt-6 sm:text-xl lg:text-2xl">
                        Expertise Built on Experience
                    </p>

                    {/* CALL TO ACTION */}
                    <Link
                        to="/contact"
                        className="wb-button mt-7 inline-flex items-center gap-3 text-sm sm:mt-9 sm:text-base"
                    >
                        Let's Work Together
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </div>

        </section>
    );
}
