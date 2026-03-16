import classNames from "classnames";
import Link from "next/link";

import Image from "@/components/shared/Image";
import { capitalize, getDarkerColor } from "@/utils/common";

export default function PostCard({
    post,
    className = "h-[308px]",
    group = "h3",
    isClassic,
    featured,
    imageClassName = "h-[188px]",
    categorySlug,
}) {
    const category = post.expand?.categories;

    return (
        <Link
            className={classNames(
                "relative w-full rounded-lg",
                "flex flex-row lg:flex-col gap-5",
                className,
                {
                    "overflow-hidden aspect-video": !isClassic || featured,
                },
            )}
            data-cue="fadeInUp"
            data-group={group}
            href={`/tin-tuc/${post.slug}`}
            title={post.name}
        >
            <Image
                alt={post.name}
                className={classNames("object-cover rounded-[4px]", {
                    "lg:aspect-video": !isClassic,
                    "w-[120px] h-[120px] flex-none lg:w-full lg:h-auto lg:aspect-video":
                        isClassic && !featured,
                    "w-full": featured,
                })}
                fill={!isClassic}
                src={post.image}
                unoptimized
                {...(isClassic ? { height: 500, width: 500 } : {})}
            />

            <div
                className={classNames({
                    "absolute bottom-0 p-5 w-full z-10 text-white":
                        !isClassic || featured,
                })}
            >
                {/* <strong
                    className="py-1 px-2 rounded-2xl text-xs mb-2 inline-block border"
                    style={{
                        backgroundColor: getDarkerColor(
                            category?.color || "#005993",
                            90,
                        ),
                        color: category?.color || "#005993",
                        borderColor: getDarkerColor(
                            category?.color || "#005993",
                            60,
                        ),
                    }}
                >
                    {category?.name}
                </strong> */}
                <h3
                    className={classNames("font-normal", {
                        "line-clamp-1": !isClassic,
                        "line-clamp-2": isClassic,
                    })}
                >
                    {capitalize(post.name)}
                </h3>
            </div>

            {(!isClassic || featured) && (
                <div className="absolute inset-0  rounded-2xl bg-gradient-to-t from-black to-transparent" />
            )}
        </Link>
    );
}
