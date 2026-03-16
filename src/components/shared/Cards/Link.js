import { LinkIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import Link from "next/link";

import Image from "@/components/shared/Image";
import { getDarkerColor } from "@/utils/common";

export default function LinkCard({
    item,
    className = "h-[308px]",
    group = "h3",
}) {
    return (
        <Link
            className={classNames(
                "relative w-full rounded-2xl overflow-hidden",
                className,
            )}
            data-cue="fadeInUp"
            data-group={group}
            href={item.link}
            target="_blank"
            title={item.title}
        >
            <Image
                alt={item.title}
                className="w-full h-full object-cover"
                fill
                src={item.image}
            />

            <div className="absolute bottom-0 p-5 w-full z-10 text-white">
                <strong
                    className="py-1 px-2 rounded-2xl text-xs mb-2 inline-flex gap-2 items-center"
                    style={{
                        backgroundColor: getDarkerColor("#ff0000", 90),
                        color: "#ff0000",
                    }}
                >
                    <LinkIcon className="size-4" />
                    Liên kết
                </strong>
                <h3 className="font-normal line-clamp-2">{item.title}</h3>
            </div>

            <div className="absolute inset-0  rounded-2xl bg-gradient-to-t from-black to-transparent" />
        </Link>
    );
}
