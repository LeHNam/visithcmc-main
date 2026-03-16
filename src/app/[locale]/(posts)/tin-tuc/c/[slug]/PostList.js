"use client";

import classNames from "classnames";
import { useMemo, useState } from "react";
import useSWRInfinite from "swr/infinite";

import PostCard from "@/components/shared/Cards/Post";
import Loading from "@/components/shared/Loading";
import SpanLang from "@/components/shared/Locales/SpanLang";
import useAnimated from "@/hooks/useAnimated";
import { useCurrentLocale } from "@/locales/client";
import { getList } from "@/service/http/common";

export default function PostList({
    filter = "",
    perPage = 9,
    className = "",
    categorySlug = null,
}) {
    const locale = useCurrentLocale();
    const [isLoadMorePending, setIsLoadMorePending] = useState(false);

    const { data, error, isLoading, isValidating, size, setSize } =
        useSWRInfinite(
            (pageIndex, previousPageData) => {
                if (
                    previousPageData &&
                    previousPageData.page >= previousPageData.totalPages
                ) {
                    return null;
                }

                return ["post-list", locale, filter, perPage, pageIndex + 1];
            },
            async ([, , activeFilter, limit, page]) => {
                return getList("posts", {
                    page,
                    perPage: limit,
                    filter: activeFilter ?? "",
                    expand: "categories",
                    sort: "-created",
                });
            },
        );

    const posts = useMemo(
        () => data?.flatMap((page) => page.items ?? []) ?? [],
        [data],
    );

    useAnimated([posts]);

    const lastPage = data?.[data.length - 1];
    const hasMore = lastPage ? lastPage.page < lastPage.totalPages : false;
    const isEmpty = !isLoading && posts.length === 0;
    const showLoadMore = hasMore && posts.length > 0;
    const isLoadingMore =
        (isValidating && hasMore && posts.length > perPage) ||
        isLoadMorePending;

    const handleLoadMore = async () => {
        if (!hasMore) {
            return;
        }

        setIsLoadMorePending(true);

        try {
            await setSize(size + 1);
        } finally {
            setIsLoadMorePending(false);
        }
    };

    return (
        <section className={classNames("space-y-10 pb-20", className)}>
            {error && (
                <p className="text-center text-red-500">
                    <SpanLang>Không thể tải danh sách bài viết.</SpanLang>
                </p>
            )}

            {isLoading && !posts.length ? (
                <Loading className="h-40" />
            ) : isEmpty ? (
                <p className="text-center text-neutral-500">
                    <SpanLang>Chưa có bài viết nào.</SpanLang>
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <PostCard
                            categorySlug={categorySlug}
                            className=""
                            group="post-list"
                            isClassic
                            key={post.id}
                            post={post}
                        />
                    ))}
                </div>
            )}

            {showLoadMore && (
                <div
                    className="flex items-center justify-center"
                    data-cue="fadeInUp"
                    data-group="h5"
                >
                    <button
                        className="btn btn-outline rounded-full px-6 min-w-[180px]"
                        disabled={isLoadingMore}
                        onClick={handleLoadMore}
                        type="button"
                    >
                        {isLoadingMore ? (
                            <Loading className="h-5" />
                        ) : (
                            <SpanLang>Xem thêm</SpanLang>
                        )}
                    </button>
                </div>
            )}
        </section>
    );
}
