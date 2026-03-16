import EventVouchers from "@/app/[locale]/(events)/events/Vouchers";
import HomeBanners from "@/app/[locale]/(home)/Banners";
import HomeEvents from "@/app/[locale]/(home)/Events";
import { getCurrentLocale } from "@/locales/server";
import { getSingleSite } from "@/service/http/common";
import { getEventBanners } from "@/service/http/events";
import { getPostBanners } from "@/service/http/post";
import { setCurrentLocale } from "@/service/pb";

export default async function EventsPage() {
    setCurrentLocale(await getCurrentLocale());
    const site = await getSingleSite("events_page", {
        expand: "blog_category",
    });
    const banners = await getEventBanners();

    return (
        <>
            <HomeBanners banners={banners} link="/events" />

            <HomeEvents
                site={{
                    title: site.name,
                }}
            />

            <EventVouchers />

            <span />
        </>
    );
}
