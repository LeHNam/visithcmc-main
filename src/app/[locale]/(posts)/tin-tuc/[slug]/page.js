import { notFound, redirect } from "next/navigation";

import PageDetail from "@/app/[locale]/PageDetail";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { getCurrentLocale } from "@/locales/server";
import { getArticle, getSingle } from "@/service/http/common";
import { setCurrentLocale } from "@/service/pb";
import { mediaUrl } from "@/utils/media";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = await getArticle(slug);

    if (!post) {
        return notFound();
    }

    return {
        title: post.name,
        description: post.description,
        openGraph: {
            images: [mediaUrl(post.image)],
        },
    };
}

export default async function PostDetail({ params }) {
    const { slug } = await params;

    setCurrentLocale(await getCurrentLocale());

    const post = await getArticle(slug);

    if (!post) {
        notFound();

        return null;
    }

    if (post?.slug !== slug) {
        redirect(`/tin-tuc/${post.slug}`, "replace");

        return null;
    }

    return (
        <div className="container space-y-8 px">
            <Breadcrumb
                items={[
                    {
                        label: "Trang chủ",
                    },
                    {
                        label: post.expand?.categories.name,
                    },
                    {
                        label: post.name,
                    },
                ]}
            />

            {/*<Image*/}
            {/*    Alt={post.name}*/}
            {/*    ClassName="object-cover h-[400px] rounded-2xl"*/}
            {/*    Height={400}*/}
            {/*    Src={post.image}*/}
            {/*    Width={1440}*/}
            {/*/>*/}

            <PageDetail post={post} />
        </div>
    );
}
