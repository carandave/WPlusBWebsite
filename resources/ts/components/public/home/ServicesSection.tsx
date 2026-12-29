
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { usePublicServices } from "../../../features/public/services/hooks/usePublicServices";



export default function ServicesSection() {
    const { data: services = [], isLoading, isError } = usePublicServices();

    return (
        <section
    id="services"
    className="scroll-mt-20 bg-[#f9f9f9] py-16 sm:py-20 lg:py-24"
>
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

                {/* SECTION HEADER */}
                <div className="mb-5 flex w-full justify-center text-center">
                    <h2 className="wb-section-title">
                        Our <em>Services</em>
                    </h2>
                </div>



                {/* LOADING */}
                {isLoading && (
                    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-[380px] animate-pulse rounded-md bg-[#efefef]"
                            />
                        ))}
                    </div>
                )}

                {/* ERROR */}
                {isError && (
                    <p className="py-10 text-center text-[#1c2733]">
                        Unable to load services. Please try again later.
                    </p>
                )}

                {/* SERVICES */}
                {!isLoading && !isError && (
                    <>
                        {services.length > 0 ? (
                            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                                {services.map((service) => (
                                    <article
                                        key={service.id}
                                        className="group overflow-hidden rounded-md bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        {/* IMAGE */}
                                        <div className="h-56 overflow-hidden bg-[#efefef]">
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

                                        {/* CONTENT */}
                                        <div className="flex min-h-[220px] flex-col p-6 sm:p-7">
                                            <h3 className="font-display text-2xl text-[#1c2733]">
                                                {service.title}
                                            </h3>

                                           <p className="mt-3 whitespace-pre-line line-clamp-3 text-sm leading-7 text-[#1c2733]/80 sm:text-base">
    {service.short_description ||
        service.description ||
        "Learn more about this service."}
</p>

                                            <Link
                                                to={`/services/${service.slug}`}
                                                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#c0392b] transition-all hover:gap-3"
                                            >
                                                Learn More
                                                <ArrowRight size={17} />
                                            </Link>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <p className="py-10 text-center text-[#1c2733]">
                                No services available at the moment.
                            </p>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
