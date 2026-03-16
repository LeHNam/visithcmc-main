"use client";

import classNames from "classnames";
import Link from "next/link";

import PostCard from "@/components/shared/Cards/Post";
import Loading from "@/components/shared/Loading";
import SpanLang from "@/components/shared/Locales/SpanLang";
import useAnimated from "@/hooks/useAnimated";
import useSWR from "@/hooks/useLocaleSWR";
import { getList } from "@/service/http/common";

export default function DiscoverPosts({
    filter = "",
    featured,
    title = "Khám phá thêm",
    perPage = null,
    className = "",
    slug = null,
}) {
    const { data: posts, isLoading } = useSWR(
        `discover-posts-${featured ? 1 : 0}-${filter}`,
        async () => {
            return getList("posts", {
                page: 1,
                perPage: perPage ? perPage : featured ? 2 : 7,
                filter: filter ? filter : featured ? "featured=true" : "",
                expand: "categories",
            });
        },
    );

    useAnimated([posts]);

    return (
        <section
            className={`container px py-16 lg:py-24 space-y-10 ${className}`}
        >
            {title && (
                <h2
                    className="text-4xl font-normal text-center"
                    data-cue="fadeInUp"
                    data-group="h5"
                >
                    <SpanLang>{title}</SpanLang>
                </h2>
            )}

            {isLoading && <Loading />}

            <div
                className={classNames(
                    "flex flex-col lg:grid gap-6 grid-cols-1",
                    {
                        "lg:grid-cols-12": !featured,
                        "lg:grid-cols-6": featured,
                    },
                )}
            >
                {posts?.items?.map((post, index) => (
                    <PostCard
                        categorySlug={slug}
                        className={classNames(
                            featured
                                ? {
                                      /*
                                       *   "col-span-3": index <= 1,
                                       *   "col-span-2": index > 1,
                                       */
                                      "col-span-3": true,
                                  }
                                : {
                                      "col-span-4": index < 3,
                                      "col-span-3": index >= 3,
                                  },
                        )}
                        featured={featured || index < 3}
                        group="h5"
                        imageClassName={classNames({
                            "h-[150px] lg:h-[308px]": index < 3,
                            "h-[123px] w-[180px] flex-none lg:w-full rounded-lg lg:h-[188px]":
                                index >= 3,
                        })}
                        isClassic={!featured}
                        key={post.id}
                        post={post}
                    />
                ))}
            </div>

            {slug !== null && (
                <div
                    className="flex items-center justify-center"
                    data-cue="fadeInUp"
                    data-group="h5"
                >
                    <Link
                        className="btn btn-red btn-outline mx-auto"
                        href={`/tin-tuc/c/${slug}`}
                    >
                        <SpanLang>Xem thêm</SpanLang>
                    </Link>
                </div>
            )}
        </section>
    );
}
