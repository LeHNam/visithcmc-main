"use client";
import classNames from "classnames";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Fragment } from "react";

import SpanLang from "@/components/shared/Locales/SpanLang";
import { useLoaded } from "@/hooks";
import useAnimated from "@/hooks/useAnimated";

export default function Breadcrumb({ items, className = "" }) {
    const query = useSearchParams();

    useAnimated([query]);

    const loaded = useLoaded();

    if (!loaded) {
        return null;
    }

    return (
        <div
            className={classNames(
                className,
                "flex items-center gap-2",
                "pt-36 lg:pt-48 font-light",
                "overflow-hidden",
            )}
        >
            {items.map((item, index) => (
                <Fragment key={index}>
                    {item.link ? (
                        <Link href={item.link}>
                            <SpanLang className="max-w-[500px] overflow-hidden text-ellipsis whitespace-nowrap">
                                {item.label}
                            </SpanLang>
                        </Link>
                    ) : (
                        <div className="flex items-center gap-2" key={index}>
                            <SpanLang className="max-w-[500px] overflow-hidden text-ellipsis whitespace-nowrap line-clamp-1">
                                {item.label}
                            </SpanLang>
                        </div>
                    )}

                    {index < items.length - 1 && (
                        <span className="text-gray-300">/</span>
                    )}
                </Fragment>
            ))}
        </div>
    );
}
