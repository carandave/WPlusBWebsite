
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { usePublicService } from "../../features/public/services/hooks/usePublicServices";
import { useLayoutEffect } from "react";
import PublicLoading from "../../components/ui/PublicLoading";

export default function ServiceDetails() {
    const { slug = "" } = useParams();

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [slug]);

    const {
        data: service,
        isLoading,
        isError,
    } = usePublicService(slug);

    if (isLoading) {
        return (
            <PublicLoading />
        );
    }

    if (isError || !service) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f9f9f9] px-5 text-center">
                <h1 className="font-display text-3xl text-[#1c2733]">
                    Service Not Found
                </h1>

                <p className="mt-3 text-[#1c2733]/70">
                    The service you're looking for may no longer be available.
                </p>

                <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#016884]"
                >
                    <ArrowLeft size={18} />
                    Back to Services
                </Link>
            </main>
        );
    }

    return (
        <main className="bg-[#f9f9f9]">
            {/* HERO */}
            <section className="bg-[#1c2733] px-5 py-20 sm:py-28">
                <div className="mx-auto max-w-7xl">
                    <Link
    to="/#services"
    className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
>
    <ArrowLeft size={17} />
    Back
</Link>

                    <h1 className="max-w-4xl font-display text-4xl leading-tight text-white sm:text-5xl">
                        {service.title}
                    </h1>

                    {service.short_description && (
                        <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 sm:text-lg">
                            {service.short_description}
                        </p>
                    )}
                </div>
            </section>

            {/* SERVICE CONTENT */}
<section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-5 lg:gap-16 lg:py-24">
    {/* DESCRIPTION */}
    {/* DESCRIPTION */}
<div className="lg:col-span-3">
    {service.description ? (
        <div className="space-y-4 text-base leading-8 text-[#1c2733] sm:text-lg">
            {service.description
                .split(/\r?\n/)
                .filter((line) => line.trim() !== "")
                .map((line, index) => (
                    <p key={index}>
                        {line.trim()}
                    </p>
                ))}
        </div>
    ) : (
        <p className="text-[#1c2733]/70">
            More information about this service will be available soon.
        </p>
    )}
</div>

    {/* FEATURED IMAGE */}
    {service.featured_image_url && (
        <div className="lg:col-span-2">
            <img
                src={service.featured_image_url}
                alt={service.title}
                className="w-full rounded-md object-cover"
            />
        </div>
    )}
</section>

            {/* CONTACT CTA */}
            <section className="bg-[#efefef] px-5 py-16 text-center sm:py-20">
                <h2 className="font-display text-3xl text-[#1c2733] sm:text-4xl">
                    Let's Talk About Your Business.
                </h2>

                <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#1c2733]/80">
                    Connect with our team and discover how we can help
                    address your business needs.
                </p>

                <Link
                    to="/contact"
                    className="wb-button mt-8 inline-flex items-center gap-3"
                >
                    Contact Us
                    <ArrowRight size={18} />
                </Link>
            </section>
        </main>
    );
}
