
import { useState } from "react";
import { ChevronDown } from "lucide-react";

import aboutBack from "../../../components/public/about/about_back.jpg";
import aboutFront from "../../../components/public/about/about_front.png";

const aboutItems = [
    {
    title: "Family Governance",
    description: [
        "The people are the company’s most important resource.",
        "To ensure a lasting legacy, we provide the family business ownership group with a comprehensive governance plan that touches on their business philosophy, distinct roles and responsibilities, and more to ensure effective succession and conflict resolution.",
    ],
},
    {
        title: "Non-Governance",
        description:
            "The company also does advisory for transaction services, taxation and accountancy, organizational development, strategic planning, operational optimization, and legal-related concerns.",
    },
    {
        title: "Business Turnaround",
        description:
            "W+B identifies pain points found in integral areas of the business through rigorous analysis. We then provide key solutions that can reverse previous damaging decisions and fuel positive performance, business stability, and business continuity.",
    },
    {
        title: "Online/Mobile Mentoring",
        description: [
            "The firm’s latest business consultancy service which aims to connect struggling business owners with seasoned experts to ensure that their companies stay afloat.",
            "W+B offers lifelines in the form of 30-minute consultations to micro-business owners in order to help them with their business needs.",
        ],
    },
];

function AboutSection() {
    const [activeItem, setActiveItem] = useState<number | null>(null);
    const [showMore, setShowMore] = useState(false);

    const toggleItem = (index: number) => {
        setActiveItem(activeItem === index ? null : index);
    };

    return (
        <section className="overflow-hidden bg-[#efefef] py-12 sm:py-16 lg:py-20">
            <div className="wb-container">
                <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">

                    {/* LEFT CONTENT */}
                    <div className="w-full text-left">

                        {/* HEADING */}
                        <h2 className="wb-section-title mb-6 text-left">
    About the <em>Company</em>
</h2>

                        {/* INTRODUCTION AND KNOW MORE */}
                        <div className="mb-8">

                            <p className="text-base leading-[1.9] text-[#1c2733] sm:text-lg">
                                Wong + Bernstein (W+B) Advisory Group is a
                                professional business advisory firm officially
                                established in 2009. Its founders are industry
                                mavericks with a combined 100 years of experience.
                                W+B advisors have defied the conventional
                                approach to management consulting when they saw
                                the opportunity to provide a completely different
                                advice and hands-on support to organizations that
                                are faced with operational and financial
                                challenges – pressing situations that require
                                prompt action, objectivity and real results.
                            </p>

                            {/* EXTENDED DESCRIPTION */}
                            <div
                                className={`grid transition-all duration-500 ease-in-out ${
                                    showMore
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="pt-4 text-base leading-[1.9] text-[#1c2733] sm:text-lg">
                                        As an outcome, W+B helped paved the way
                                        to an industry standard that offers fast
                                        turnaround management, corporate
                                        reorganization and performance
                                        improvement for companies and
                                        stakeholders.
                                    </p>
                                </div>
                            </div>

                            {/* KNOW MORE BUTTON */}
                            <button
                                type="button"
                                onClick={() => setShowMore(!showMore)}
                                aria-expanded={showMore}
                                className="mt-4 inline-flex items-center gap-2 font-semibold text-[#c0392b] underline underline-offset-4 transition-colors duration-300 hover:text-[#1c2733]"
                            >
                                {showMore ? "Know Less" : "Know More"}

                                <ChevronDown
                                    size={18}
                                    className={`transition-transform duration-300 ${
                                        showMore ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                        </div>

                        {/* INTERACTIVE ACCORDION */}
                        <div className="space-y-3">
                            {aboutItems.map((item, index) => {
                                const isActive = activeItem === index;

                                return (
                                    <div
                                        key={item.title}
                                        className="overflow-hidden rounded-md border border-[#c0392b]/20 bg-white shadow-sm transition-all duration-300"
                                    >

                                        {/* BUTTON */}
                                        <button
                                            type="button"
                                            onClick={() => toggleItem(index)}
                                            aria-expanded={isActive}
                                            aria-controls={`about-content-${index}`}
                                            className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-white transition-colors duration-300 sm:px-6 ${
                                                isActive
                                                    ? "bg-[#1c2733]"
                                                    : "bg-[#c0392b] hover:bg-[#a93226]"
                                            }`}
                                        >
                                            <span>{item.title}</span>

                                            <ChevronDown
                                                size={20}
                                                className={`shrink-0 transition-transform duration-300 ${
                                                    isActive
                                                        ? "rotate-180"
                                                        : ""
                                                }`}
                                            />
                                        </button>

                                        {/* EXPANDED DESCRIPTION */}
                                        <div
                                            id={`about-content-${index}`}
                                            className={`grid transition-all duration-300 ease-in-out ${
                                                isActive
                                                    ? "grid-rows-[1fr] opacity-100"
                                                    : "grid-rows-[0fr] opacity-0"
                                            }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="border-t border-gray-100 px-5 py-5 sm:px-6">
    <div className="space-y-3 text-sm leading-[1.9] text-[#1c2733] sm:text-base">
        {Array.isArray(item.description) ? (
            item.description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))
        ) : (
            <p>{item.description}</p>
        )}
    </div>
</div>
                                            </div>
                                        </div>

                                    </div>
                                );
                            })}
                        </div>

                    </div>

                    {/* RIGHT IMAGE COMPOSITION */}
                   <div className="relative mx-auto w-full max-w-[620px] py-8 sm:py-10 lg:sticky lg:top-28">

                        {/* BACKGROUND IMAGE */}
                        <div className="ml-auto w-full">
                            <img
                                src={aboutBack}
                                alt="W+B Advisory Group background"
                                className="h-auto max-h-[480px] w-full rounded-md object-contain object-center"
                            />
                        </div>

                        {/* FRONT IMAGE */}
                        <div className="absolute -bottom-2 left-0 w-[70%] sm:-bottom-4 sm:w-[72%]">
                            <img
                                src={aboutFront}
                                alt="W+B Advisory Group"
                                className="h-auto max-h-[400px] w-full object-contain object-center"
                            />
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default AboutSection;
