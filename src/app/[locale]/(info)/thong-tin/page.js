import InfoIntroduction from "@/app/[locale]/(info)/thong-tin/InfoIntruction";
import InfoPublications from "@/app/[locale]/(info)/thong-tin/InfoPublications";
import InfoQnA from "@/app/[locale]/(info)/thong-tin/InfoQnA";
import InfoWelcome from "@/app/[locale]/(info)/thong-tin/InfoWelcome";
import Image from "@/components/shared/Image";
import { getCurrentLocale } from "@/locales/server";
import { getSingleSite } from "@/service/http/common";
import { setCurrentLocale } from "@/service/pb";

import DiscoverPosts from "../../(discover)/see-you-do/Posts";

export default async function InfoPage() {
    setCurrentLocale(await getCurrentLocale());
    const site = await getSingleSite("information_page");

    return (
        <>
            <section className="relative overflow-hidden h-[453px] lg:h-[800px] w-full text-center">
                <Image
                    alt="banner"
                    className="object-cover"
                    fill
                    src={site.banner}
                />

                <div className="banner-backdrop" />

                <h1 className="text-3xl lg:text-6xl text-white mt-64 z-10 relative">
                    {site.name}
                </h1>
            </section>

            <InfoWelcome site={site} />

            <InfoQnA site={site} />

            <InfoIntroduction site={site} />

            <InfoPublications site={site} />

            <DiscoverPosts
                className="!pt-0"
                featured
                filter={`categories~'${site.blog_category}'`}
                perPage={12}
                title={site.blog_title}
            />
        </>
    );
}
