import { redirect } from "next/navigation";

import DiscoverPosts from "@/app/[locale]/(discover)/see-you-do/Posts";
import { getSingle, getSingleSite } from "@/service/http/common";
import { getPostBanners } from "@/service/http/post";
import { setCurrentLocale } from "@/service/pb";

export default async function DiscoverDetail({ params }) {
    const { slug, locale } = await params;

    console.log("-----llllocale", locale);

    setCurrentLocale(locale);

    const category = await getSingle("categories_tree", slug);

    if (!category || category.locale !== locale) {
        console.log("okokokokoko");

        return redirect("/see-you-do", "push");
    }

    console.log("category", category);

    const banners = await getPostBanners({
        categoryId: category.id,
    });

    console.log("banners", banners);

    return (
        <>
            <DiscoverPosts
                featured
                filter={`categories ~ "${category.id}"`}
                slug={category.slug}
                title={`Trải nghiệm ${category.name}`}
            />

            <DiscoverPosts className="!pt-0" />

            {/*<HomeDistrict />*/}

            <span />
        </>
    );
}
