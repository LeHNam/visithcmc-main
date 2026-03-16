"use client";

import BrandScroller from "@/components/shared/BrandScroller";
import Image from "@/components/shared/Image";
import MySlider from "@/components/shared/MySlider";
import useSWR from "@/hooks/useLocaleSWR";
import { getList } from "@/service/http/common";

export default function HomePartners({ site }) {
    const { data: partners } = useSWR("all-partners", async () => {
        return getList("partners", {
            page: -1,
        });
    });

    console.log("partners", partners);

    return (
        <section className="py-10 lg:py-24">
            <h2 className="text-3xl lg:text-6xl font-normal text-center">
                {site.partners_title}
            </h2>

            <BrandScroller className="mt-16" items={partners || []} />
        </section>
    );
}
