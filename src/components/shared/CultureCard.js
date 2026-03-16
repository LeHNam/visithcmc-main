"use client";

import classNames from "classnames";
import Link from "next/link";

import Image from "@/components/shared/Image";
import { capitalize } from "@/utils/common";

export default function CultureCard({ item }) {
    return (
        <Link
            className={classNames(
                "lg:bg-gray-100 text-left rounded-2xl p-0 lg:block overflow-hidden",
                "flex",
            )}
            data-cue="fadeInUp"
            data-group="h3"
            href={`/tin-tuc/${item.slug}`}
        >
            <div
                className={classNames(
                    "lg:h-[308px] lg:w-full relative",
                    "h-[82px] w-[124px] flex-none",
                )}
            >
                <Image
                    alt={item.name}
                    className="w-full h-full object-cover rounded-t-2xl rounded-b-2xl lg:rounded-b-none"
                    fill
                    src={item.image}
                    unoptimized
                />
            </div>

            <div className="p-3">
                <h3 className="text-lg line-clamp-2">
                    {capitalize(item.name)}
                </h3>
            </div>
        </Link>
    );
}
