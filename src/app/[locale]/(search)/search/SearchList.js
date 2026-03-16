"use client";

import { useEffect } from "react";
import useSWRInfinite from "swr/infinite";

import PostCard from "@/components/shared/Cards/Post";
import SpanLang from "@/components/shared/Locales/SpanLang";
import { getList } from "@/service/http/common";

import { getMorePosts, makeFilter } from "./actions";

export default function SearchList({ q }) {
    const getKey = (pageIndex, previousPageData) => {
        // Reached the end
        if (previousPageData && !previousPageData.items?.length) return null;

        // SWR key
        return ["posts", q, pageIndex + 1];
    };

    const { data, size, setSize, isLoading, isValidating } = useSWRInfinite(
        getKey,
        async ([_key, _q, page]) => {
            return getList("posts", {
                filter: await makeFilter(q),
                expand: "categories",
                perPage: 12,
                page,
            });
        },
    );

    const posts = data ? data.flatMap((page) => page.items) : [];
    const totalItems = data?.[0]?.totalItems || 0;
    const isLoadingMore =
        isLoading ||
        (size > 0 && data && typeof data[size - 1] === "undefined");
    const isEmpty = data?.[0]?.items?.length === 0;
    const isReachingEnd =
        isEmpty || (data && data[data.length - 1]?.items?.length < 12);

    const handleLoadMore = async () => {
        setSize(size + 1);
    };

    useEffect(() => {
        if (!isLoading && !isValidating) {
            window.updateCue?.();
        }
    }, [data, isLoading, isValidating]);

    return (
        <section className="container max-w-[1000px] mt-10">
            <h1
                className="text-2xl font-bold mb-4"
                data-cue="fadeInUp"
                data-group="h3"
            >
                <strong>{q}</strong>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {posts?.length > 0
                    ? posts.map((post) => (
                          <PostCard
                              className=""
                              isClassic
                              key={post.id}
                              post={post}
                          />
                      ))
                    : !isLoading && (
                          <p className="text-center text-gray-500 col-span-full">
                              <SpanLang>Không có kết quả nào phù hợp</SpanLang>.
                          </p>
                      )}
            </div>

            {!isReachingEnd && (
                <div
                    className="flex justify-center mt-8"
                    data-cue="fadeInUp"
                    data-group="h3"
                >
                    <button
                        className="btn-primary"
                        disabled={isLoadingMore}
                        onClick={handleLoadMore}
                        type="button"
                    >
                        {isLoadingMore ? (
                            <SpanLang>Đang tải...</SpanLang>
                        ) : (
                            <SpanLang>Xem thêm</SpanLang>
                        )}
                    </button>
                </div>
            )}
        </section>
    );
}
