import DiscoverPosts from "@/app/[locale]/(discover)/see-you-do/Posts";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { getSingle } from "@/service/http/common";

import PostList from "./PostList";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const category =
        slug === "_" ? null : await getSingle("categories_tree", slug);

    return {
        title: category?.name || "Tin tức",
    };
}

export default async function NewsCategoryPage({ params }) {
    const { slug } = await params;
    const category =
        slug === "_"
            ? {
                  name: "Tin tức",
                  id: "",
              }
            : await getSingle("categories_tree", slug);

    return (
        <div className="container space-y-8 px">
            <Breadcrumb
                items={[
                    {
                        label: "Trang chủ",
                    },
                    {
                        label: category.name,
                    },
                ]}
            />

            <PostList
                categorySlug={slug}
                filter={category.id ? `categories ~ "${category.id}"` : ""}
                perPage={20}
            />
        </div>
    );
}
