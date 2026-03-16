import DiscoverPosts from "@/app/[locale]/(discover)/see-you-do/Posts";
import HomeBanners from "@/app/[locale]/(home)/Banners";
import { getCurrentLocale } from "@/locales/server";
import { getSingleSite } from "@/service/http/common";
import { getPostBanners } from "@/service/http/post";
import { setCurrentLocale } from "@/service/pb";

export default async function Posts() {
    const locale = await getCurrentLocale();

    const site = await getSingleSite("news_page", {
        expand: "tourism,about_hcmc",
    });

    setCurrentLocale(locale);
    const banners = await getPostBanners({});

    return (
        <>
            <HomeBanners banners={banners} />

            <DiscoverPosts
                filter={`
                        categories != '${site.tourism}' && categories != '${site.about_hcmc}'
                    `}
                slug="_"
                title="Tin tức Du lịch Thành phố Hồ Chí Minh"
            />

            <DiscoverPosts
                className="!pt-0"
                filter={`categories~'${site.tourism}'`}
                perPage={11}
                slug={site.expand?.tourism?.slug}
                title="Bài viết mới nhất"
            />

            <DiscoverPosts
                className="!pt-0"
                filter={`categories~'${site.about_hcmc}'`}
                perPage={12}
                slug={site.expand?.about_hcmc?.slug}
                title="Bài viết quốc tế về Thành phố Hồ Chí Minh"
            />

            <span />
        </>
    );
}
