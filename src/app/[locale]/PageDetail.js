"use client";

import useAnimated from "@/hooks/useAnimated";
import { replaceOldContent } from "@/utils/common";

export default function PageDetail({ post }) {
    useAnimated([]);

    return (
        <div className="w-full lg:w-2/3 fr-view m-auto pb-24">
            <h1
                className="text-lg lg:text-3xl font-normal mb-10"
                data-cue="fadeInUp"
                data-group="h3"
            >
                {post.name}
            </h1>

            <article
                dangerouslySetInnerHTML={{
                    __html: replaceOldContent(post.content),
                }}
                data-cue="fadeInUp"
                data-group="h3"
            />
        </div>
    );
}
