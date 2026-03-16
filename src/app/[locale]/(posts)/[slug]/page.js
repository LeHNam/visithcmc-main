import { notFound } from "next/navigation";

import PageDetail from "@/app/[locale]/PageDetail";
import Breadcrumb from "@/components/shared/Breadcrumb";
import LinkCard from "@/components/shared/Cards/Link";
import GalleryImages from "@/components/shared/GalleryImages";
import Image from "@/components/shared/Image";
import { getSingle } from "@/service/http/common";
import { toArray } from "@/utils/common";
import { mediaUrl } from "@/utils/media";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const page = await getSingle("pages", slug);

    if (!page) {
        return notFound();
    }

    return {
        title: page.name,
        description: page.description,
        openGraph: {
            images: [mediaUrl(page.image)],
        },
    };
}

export default async function Page({ params }) {
    const { slug } = await params;

    const post = await getSingle("pages", slug);

    return (
        <div className="container space-y-8 px">
            <Breadcrumb
                items={[
                    {
                        label: "Trang chủ",
                    },
                    {
                        label: post.name,
                    },
                ]}
            />

            {Boolean(post.image) && (
                <Image
                    alt={post.name}
                    className="object-cover h-[400px] rounded-2xl"
                    height={400}
                    src={post.image}
                    width={1440}
                />
            )}

            <PageDetail post={post} />

            {toArray(post.gallery).length > 0 && (
                <GalleryImages
                    className="py-10 block"
                    items={toArray(post.gallery).map((item) => ({
                        image: item,
                        name: post.name,
                    }))}
                />
            )}

            {post.links?.length > 0 && (
                <section className="pb-10">
                    <h2 className="text-2xl lg:text-4xl font-normal text-center mb-10">
                        Bài viết liên quan
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                        {post.links.map((link, index) => (
                            <LinkCard item={link} key={index} />
                        ))}
                    </div>
                </section>
            )}

            {Boolean(post.partner_banner) && (
                <Image
                    alt={post.name}
                    className="object-cover h-[400px] rounded-2xl !mb-10"
                    height={400}
                    src={post.partner_banner}
                    width={1440}
                />
            )}
        </div>
    );
}
