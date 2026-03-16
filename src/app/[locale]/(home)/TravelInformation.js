"use client";

import { ChatBubbleLeftEllipsisIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

import Image from "@/components/shared/Image";
import InlineIcon from "@/components/shared/InlineIcon";
import MySlider from "@/components/shared/MySlider";
import useSWR from "@/hooks/useLocaleSWR";
import { useCurrentLocale } from "@/locales/client";
import { getList } from "@/service/http/common";

export default function HomeTravelInformation({ site }) {
    const { travel_info_title } = site;
    const locale = useCurrentLocale();
    const { data: items } = useSWR("home-travel-information", async () => {
        return getList("travel_information", {
            page: -1,
            locale,
            expand: "post",
        });
    });

    return (
        <section className="py-24 px">
            <div className="container">
                <h2
                    className="text-2xl lg:text-6xl font-normal text-center"
                    data-cue="fadeInUp"
                    data-group="h4"
                >
                    {travel_info_title}
                </h2>

                <div className="full-w-container mt-12">
                    <MySlider
                        breakpoints={{
                            // Mobile spaceBetween: 10, desktop spaceBetween: 20
                            520: {
                                spaceBetween: 10,
                            },
                            1024: {
                                spaceBetween: 20,
                            },
                        }}
                        itemClass="!w-[358px] !h-[456px] !max-w-[90%]"
                        items={items || []}
                        renderItem={(item) => (
                            <Link
                                className="relative rounded-2xl overflow-hidden w-full h-full"
                                href={
                                    item.expand?.post?.slug
                                        ? `/${locale}/tin-tuc/${item.expand?.post?.slug}`
                                        : `/${locale}/thong-tin/${item.slug}`
                                }
                                key={item.id}
                            >
                                <Image
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                    height={500}
                                    src={item.image}
                                    width={500}
                                />

                                <div className="absolute bottom-0 w-full p-6 flex items-center gap-6 bg-white/70 backdrop-blur-lg">
                                    <div className="w-[40px] h-[40px] flex-none rounded-full bg-white flex items-center justify-center">
                                        <InlineIcon
                                            className="w-6 h-6 text-red-500"
                                            icon={item.icon}
                                        />
                                    </div>
                                    <p>{item.name}</p>
                                </div>
                            </Link>
                        )}
                        slidesPerView="auto"
                        spaceBetween={10}
                    />
                </div>
            </div>
        </section>
    );
}
