import HomeBanners from "@/app/[locale]/(home)/Banners";
import BusinessRegister from "@/app/[locale]/(promotion)/uu-dai/BusinesseRegister";
import Promotion from "@/app/[locale]/(promotion)/uu-dai/Promotion";
import { getCurrentLocale } from "@/locales/server";
import {
    getVoucherBanners,
    getVoucherCategories,
} from "@/service/http/voucher";
import { setCurrentLocale } from "@/service/pb";

export default async function PromotionPage() {
    setCurrentLocale(await getCurrentLocale());
    const banners = await getVoucherBanners();
    const categories = await getVoucherCategories();

    return (
        <>
            <HomeBanners
                banners={banners}
                hasReadMore={false}
                innerClass="h-[500px] lg:h-screen"
                labelClass="text-red-500 bg-red-50"
            />

            <section className="container text-center py-10 lg:py-24">
                <Promotion categories={categories} />
            </section>

            <section className="container text-center py-10 lg:py-24 px">
                <BusinessRegister />
            </section>
        </>
    );
}
