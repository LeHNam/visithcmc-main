"use client";

import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EffectFade } from "swiper/modules";

import Image from "@/components/shared/Image";
import SpanLang from "@/components/shared/Locales/SpanLang";
import MySlider from "@/components/shared/MySlider";
import { getSingle } from "@/service/http/common";
import { getPostBanners } from "@/service/http/post";
import { replaceBreaks } from "@/utils/common";

export default function HomeBanners({
    banners,
    fnPost,
    link = "/tin-tuc",
    hasReadMore = true,
    labelClass = "text-white bg-red-600",
    innerClass = "h-screen",
    categorySlug = null,
}) {
    const post = (item) => fnPost?.(item) ?? item.expand?.post;

    const [items, setItems] = useState(banners || []);

    const pathname = usePathname();

    useEffect(() => {
        setItems(banners || []);
    }, [banners]);

    /*
     * Const category = (item) =>
     *     categorySlug
     *         ? post(item).expand?.categories.find(
     *               (cat) => cat.slug === categorySlug,
     *           )
     *         : post(item).expand?.categories?.[0];
     */

    useEffect(() => {
        window.updateCue?.();
    }, [items, banners]);

    const reload = async (slug) => {
        const category = await getSingle("categories_tree", slug);

        console.log("category nenenenen", category);

        if (category?.id) {
            const b = await getPostBanners({
                categoryId: category.id,
            });

            console.log("new banners item", b);

            if (b.length > 0) setItems([...b]);
        }
    };

    useEffect(() => {
        const slug = pathname.split("/")[pathname.split("/").length - 1];

        if (
            ["kham-pha_en", "kham-pha", "see-you-do", "tin-tuc"].indexOf(
                slug,
            ) === -1
        ) {
            reload(slug);
        }
    }, [pathname]);

    return (
        <div>
            <MySlider
                className={innerClass}
                effect="fade"
                items={items}
                modules={[EffectFade]}
                renderItem={(item) => (
                    <div className="banner-bg h-full px">
                        <Image
                            alt={item.name}
                            className="object-cover"
                            fill
                            src={item.image}
                            unoptimized
                        />

                        <div className="h-full flex items-start lg:items-center relative z-40 pt-48 lg:pt-12">
                            <Link
                                className="container space-y-10"
                                href={`${link}/${post(item).slug}`}
                            >
                                {/* <p
                                    className={classNames(
                                        "p-2 inline-block uppercase rounded-full px-5",
                                        labelClass,
                                    )}
                                    data-cue="fadeInUp"
                                    data-group="h1"
                                >
                                    {item.label || category(item).name}
                                </p> */}
                                <h1
                                    className="text-white text-4xl lg:text-5xl font-medium leading-[50px] lg:leading-[75px] max-w-none lg:max-w-[861px] line-clamp-3"
                                    dangerouslySetInnerHTML={{
                                        __html: replaceBreaks(post(item).name),
                                    }}
                                    data-cue="fadeInUp"
                                    data-group="h1"
                                />

                                {hasReadMore && (
                                    <p
                                        className="btn btn-lg btn-more"
                                        data-cue="fadeInUp"
                                        data-group="h1"
                                        href={`${link}/${post(item).slug}`}
                                    >
                                        <SpanLang>Đọc thêm</SpanLang>
                                        <svg
                                            fill="none"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            width="20"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M8.5 5L15.5 12L8.5 19"
                                                stroke="white"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.5"
                                            />
                                        </svg>
                                    </p>
                                )}
                            </Link>
                        </div>
                    </div>
                )}
            />
        </div>
    );
}
