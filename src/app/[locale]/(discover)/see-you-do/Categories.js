"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import Image from "@/components/shared/Image";
import MySlider from "@/components/shared/MySlider";
import useSWR from "@/hooks/useLocaleSWR";
import { getCategories } from "@/service/http/post";
import { setCurrentLocale } from "@/service/pb";

export default function Categories({ site, locale }) {
    setCurrentLocale(locale);
    const { slug: activeSlug } = useParams();

    const { blog_category } = site;
    const { data: items } = useSWR(
        ["discover-categories", blog_category],
        async () => {
            return getCategories({
                parentId: blog_category,
            });
        },
    );

    console.log("items", items);

    return (
        <section className="container px py-16 lg:py-24 !pb-0">
            <MySlider
                className="slider-center"
                itemClass="!w-[166px]"
                items={items}
                renderItem={(item) => (
                    <Link
                        className=""
                        data-cue="fadeInUp"
                        data-group="h5"
                        href={`/see-you-do/${item.slug}`}
                        key={item.id}
                    >
                        <Image
                            alt={item.name}
                            height={500}
                            src={
                                activeSlug === item.slug ||
                                (activeSlug === "" && item.parent === "")
                                    ? item.image
                                    : item.inactive_image
                            }
                            width={500}
                        />
                    </Link>
                )}
                slidesPerView="auto"
                spaceBetween={24}
            />
        </section>
    );
}
