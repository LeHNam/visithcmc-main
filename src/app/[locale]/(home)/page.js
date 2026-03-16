import HomeBanners from "@/app/[locale]/(home)/Banners";
import HomeCulture from "@/app/[locale]/(home)/Culture";
import HomeDistrict from "@/app/[locale]/(home)/District";
import HomeEvents from "@/app/[locale]/(home)/Events";
import HomeVideo from "@/app/[locale]/(home)/HomeVideo";
import HomePartners from "@/app/[locale]/(home)/Partners";
import HomeSharing from "@/app/[locale]/(home)/Sharing";
import HomeSliders from "@/app/[locale]/(home)/Sliders";
import HomeTravelInformation from "@/app/[locale]/(home)/TravelInformation";
import HomeWelcome from "@/app/[locale]/(home)/Welcome";
import { getCurrentLocale } from "@/locales/server";
import { getList, getSingleSite } from "@/service/http/common";
import { setCurrentLocale } from "@/service/pb";

export default async function HomePage({ params }) {
    const { locale } = await params;

    setCurrentLocale(locale);
    const site = await getSingleSite("home_page");
    const banners = await getList("banners_tree", {
        page: -1,
        sort: "order",
        expand: "post.categories",
    });

    return (
        <>
            <HomeVideo site={site} />
            {/*<HomeBanners banners={banners} />*/}

            <HomeWelcome site={site} />

            <HomeSliders site={site} />

            <HomeCulture site={site} />

            <HomeEvents site={site} />

            {/*<HomeDistrict site={site} />*/}

            <HomeTravelInformation site={site} />

            <HomeSharing site={site} />

            <HomePartners site={site} />

            <span />
        </>
    );
}
