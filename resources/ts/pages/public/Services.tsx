
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { usePublicServices } from "../../features/public/services/hooks/usePublicServices";

export default function Services() {
    const { data: services = [], isLoading, isError } = usePublicServices();

    return (
        <main className="min-h-screen bg-[#f9f9f9]">
            {/* PAGE HEADER */}
            <section className="bg-[#1c2733] px-5 py-20 text-center sm:py-28">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#c0392b]">
                    What We Offer
                </p>

                <h1 className="font-display text-4xl text-white sm:text-5xl">
                    Our <em>Services</em>
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                    Discover how W+B Advisory Group helps businesses
                    navigate challenges, strengthen operations, and
                    build sustainable growth.
                </p>
            </section>

            {/* SERVICES */}
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
                {isLoading && (
                    <p className="py-12 text-center">Loading services...</p>
                )}

                {isError && (
                    <p className="py-12 text-center text-red-600">
                        Unable to load services. Please try again later.
                    </p>
                )}

                {!isLoading && !isError && (
                    services.length > 0 ? (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {services.map((service) => (
                                <article
                                    key={service.id}
                                    className="group overflow-hidden rounded-md bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="h-60 overflow-hidden bg-[#efefef]">
                                        {service.featured_image_url ? (
                                            <img
                                                src={service.featured_image_url}
                                                alt={service.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center bg-[#016884]/10">
                                                <span className="font-display text-3xl text-[#016884]">
                                                    W+B
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex min-h-[230px] flex-col p-6">
                                        <h2 className="font-display text-2xl text-[#1c2733]">
                                            {service.title}
                                        </h2>

                                        <p className="mt-3 line-clamp-4 text-sm leading-7 text-[#1c2733]/80">
                                            {service.short_description ||
                                                service.description ||
                                                "Learn more about this service."}
                                        </p>

                                        <Link
                                            to={`/services/${service.slug}`}
                                            className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#c0392b] hover:gap-3"
                                        >
                                            Learn More
                                            <ArrowRight size={17} />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <p className="py-12 text-center text-[#1c2733]">
                            No services available at the moment.
                        </p>
                    )
                )}
            </section>
        </main>
    );
}
