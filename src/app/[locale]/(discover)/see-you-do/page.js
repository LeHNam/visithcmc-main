import Categories from "@/app/[locale]/(discover)/see-you-do/Categories";
import DiscoverPosts from "@/app/[locale]/(discover)/see-you-do/Posts";
import HomeBanners from "@/app/[locale]/(home)/Banners";
import HomeDistrict from "@/app/[locale]/(home)/District";
import { getCurrentLocale } from "@/locales/server";
import { getSingleSite } from "@/service/http/common";
import { setCurrentLocale } from "@/service/pb";

export default async function DiscoverPage({ params }) {
    const { locale } = await params;

    setCurrentLocale(locale);

    const site = await getSingleSite("discover_page");

    return (
        <>
            <DiscoverPosts
                featured
                filter={`categories.parent ?~ "${site.blog_category}" && featured=true`}
                key={locale}
                perPage={6}
                title="Trải nghiệm nổi bật"
            />

            <DiscoverPosts
                className="!pt-0"
                filter={`categories.parent ?~ "${site.blog_category}"`}
                key={locale}
            />

            {/*<HomeDistrict />*/}

            <span />
        </>
    );
}
