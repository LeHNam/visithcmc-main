"use client";

import { useEffect, useState } from "react";

import CultureCard from "@/components/shared/CultureCard";
import * as Icons from "@/components/shared/Icons/culture";
import Loading from "@/components/shared/Loading";
import Tabs from "@/components/shared/Tabs";
import useSWR from "@/hooks/useLocaleSWR";
import { useCurrentLocale } from "@/locales/client";
import { getList } from "@/service/http/common";
import { getCategories } from "@/service/http/post";
import { setCurrentLocale } from "@/service/pb";

export default function HomeCulture({ site }) {
    const { culture_title, culture_category } = site;
    const [activeIndex, setActiveIndex] = useState(0);

    const locale = useCurrentLocale();

    setCurrentLocale(locale);

    console.log("----locale", locale);

    const { data: categories } = useSWR(
        ["culture-categories", culture_category],
        async () => {
            return getCategories({
                parentId: culture_category,
                locale,
            });
        },
    );

    console.log("categories", categories, culture_category);

    const getPostsByCategory = async (category, limit = 6) => {
        return getList("posts", {
            filter: !category.parent
                ? `categories.parent = "${category.id}"`
                : `categories ~ "${category.id}"`,
            perPage: limit,
            locale,
        });
    };

    const { data, isLoading } = useSWR(
        ["posts", categories?.[activeIndex], activeIndex],
        async ([name, category]) => {
            if (!category) {
                return null;
            }

            if (activeIndex === 0) {
                // Get all posts of each category
                const posts = await Promise.all(
                    categories.map((cat) => getPostsByCategory(cat, 2)),
                );

                const itemsFlat = posts.reduce((acc, post) => {
                    return [...acc, ...post.items];
                }, []);

                // Unique items by id
                const uniqueItems = new Map();

                itemsFlat.forEach((item) => {
                    if (!uniqueItems.has(item.id)) {
                        uniqueItems.set(item.id, item);
                    }
                });

                return {
                    items: Array.from(uniqueItems.values()),
                };
            }

            return getPostsByCategory(category);
        },
    );

    useEffect(() => {
        window.updateCue?.();
    }, [data]);

    return (
        <section className="container py-10 lg:py-24 space-y-10 text-center px">
            <h2
                className="text-2xl lg:text-6xl font-normal text-center"
                data-cue="fadeInUp"
                data-group="h3"
            >
                {culture_title}
            </h2>

            <Tabs
                data-cue="fadeInUp"
                data-group="h3"
                items={
                    categories?.map((category) => ({
                        name: category.name,
                        icon: category.icon,
                    })) ?? []
                }
                onClick={setActiveIndex}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {isLoading ? (
                    <Loading />
                ) : (
                    data?.items?.map((item) => (
                        <CultureCard item={item} key={item.id} />
                    ))
                )}
            </div>
        </section>
    );
}
