import Categories from "@/app/[locale]/(discover)/see-you-do/Categories";
import HomeBanners from "@/app/[locale]/(home)/Banners";
import { getSingleSite } from "@/service/http/common";
import { getPostBanners } from "@/service/http/post";
import { setCurrentLocale } from "@/service/pb";
export default async function DiscoverLayout({ children, params }) {
    const { locale } = await params;

    setCurrentLocale(locale);
    const site = await getSingleSite("discover_page");

    const banners = await getPostBanners({
        parentId: site?.blog_category,
    });

    return (
        <>
            <HomeBanners banners={banners} key={locale} />

            <Categories key={locale} locale={locale} site={site} />

            {children}
        </>
    );
}
