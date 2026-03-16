import { redirect } from "next/navigation";

import Breadcrumb from "@/components/shared/Breadcrumb";
import Image from "@/components/shared/Image";
import { getSingle } from "@/service/http/common";
import { replaceBreaks } from "@/utils/common";

export async function generateMetadata({ params }) {
    const { slug, locale } = await params;

    const item = await getSingle("travel_information", slug, { locale });

    if (!item) {
        return {};
    }

    return {
        title: item.name,
        description: item.description,
        openGraph: {
            images: [item.image],
        },
    };
}

export default async function TravelInfoDetail({ params }) {
    const { slug, locale } = await params;

    const item = await getSingle("travel_information", slug, { locale });

    if (!item) {
        return redirect(`/${locale}/thong-tin`);
    }

    if (item.locale !== locale) {
        return redirect(`/${locale}`);
    }

    return (
        <section className="container thong-tin-detail">
            <Breadcrumb
                items={[
                    {
                        label: "Trang chủ",
                        href: "/",
                    },
                    {
                        label: "Thông tin",
                        href: "/thong-tin",
                    },
                    {
                        label: item.name,
                        href: `/${locale}/thong-tin/${item.slug}`,
                    },
                ]}
            />
            <div className="max-w-4xl mx-auto pt-10 lg:pt-12 pb-10 lg:pb-20">
                <h1 className="text-3xl lg:text-4xl font-bold text-center mb-8">
                    {item.name}
                </h1>

                <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-12">
                    <Image
                        alt={item.name}
                        className="object-cover"
                        fill
                        src={item.image}
                    />
                </div>

                <div
                    className="prose prose-lg max-w-none prose-img:rounded-xl"
                    dangerouslySetInnerHTML={{
                        __html: replaceBreaks(
                            item.content || item.description || "",
                        ),
                    }}
                />
            </div>
        </section>
    );
}
