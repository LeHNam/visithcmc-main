import { redirect } from "next/navigation";

import PageDetail from "@/app/[locale]/PageDetail";
import Breadcrumb from "@/components/shared/Breadcrumb";
import Image from "@/components/shared/Image";
import { getSingle, getSingleById } from "@/service/http/common";

export default async function EventDetailPage({ params }) {
    const { slug, locale } = await params;

    const event = await getSingle("events", slug);

    if (locale !== event?.locale) {
        const res = await getSingleById(
            "events",
            event.localeLinks?.[0].inverseId,
            { locale },
        );

        console.log("res", res);

        if (res) {
            return redirect(`/events/${res.slug}`, "replace");
        }
    }

    return (
        <div className="container space-y-8 px pb-24">
            <Breadcrumb
                items={[
                    {
                        label: "Trang chủ",
                    },
                    {
                        label: "Sự kiện",
                        link: "/events",
                    },
                    {
                        label: event.name,
                    },
                ]}
            />

            <Image
                alt={event.name}
                className="object-contain rounded-2xl"
                height={400}
                src={event.image}
                width={1440}
            />

            <PageDetail post={event} />
        </div>
    );
}
