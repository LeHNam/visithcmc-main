"use client";

import Link from "next/link";
import { useMemo } from "react";

import Image from "@/components/shared/Image";

import SpanLang from "./Locales/SpanLang";
function Info({ item }) {
    return (
        <div className="absolute bottom-4 left-4 text-white bg-black bg-opacity-50 py-1 pr-3 pl-2 rounded-lg text-xs flex items-center gap-2">
            <svg
                fill="none"
                height="26"
                viewBox="0 0 28 29"
                width="25"
                xmlns="http://www.w3.org/2000/svg"
            >
                <g clipPath="url(#clip0_1192_69827)">
                    <path
                        d="M4.66675 9.83366C4.66675 8.59598 5.15841 7.409 6.03358 6.53383C6.90875 5.65866 8.09574 5.16699 9.33341 5.16699H18.6667C19.9044 5.16699 21.0914 5.65866 21.9666 6.53383C22.8417 7.409 23.3334 8.59598 23.3334 9.83366V19.167C23.3334 20.4047 22.8417 21.5917 21.9666 22.4668C21.0914 23.342 19.9044 23.8337 18.6667 23.8337H9.33341C8.09574 23.8337 6.90875 23.342 6.03358 22.4668C5.15841 21.5917 4.66675 20.4047 4.66675 19.167V9.83366Z"
                        stroke="white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M10.5 14.5C10.5 15.4283 10.8687 16.3185 11.5251 16.9749C12.1815 17.6313 13.0717 18 14 18C14.9283 18 15.8185 17.6313 16.4749 16.9749C17.1313 16.3185 17.5 15.4283 17.5 14.5C17.5 13.5717 17.1313 12.6815 16.4749 12.0251C15.8185 11.3687 14.9283 11 14 11C13.0717 11 12.1815 11.3687 11.5251 12.0251C10.8687 12.6815 10.5 13.5717 10.5 14.5Z"
                        stroke="white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M19.25 9.25V9.26167"
                        stroke="white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_1192_69827">
                        <rect
                            fill="white"
                            height="28"
                            transform="translate(0 0.5)"
                            width="28"
                        />
                    </clipPath>
                </defs>
            </svg>
            {item.name}
        </div>
    );
}
export default function GalleryImages({ items, className, linkAll }) {
    const firstItem = useMemo(() => items?.[0], [items]);
    const remainingItems = useMemo(() => items?.slice(1), [items]);

    return (
        <div className={className}>
            <div className="hidden lg:block">
                {firstItem && (
                    <div className="flex gap-6">
                        <Link
                            className="flex-1 relative aspect-square"
                            href={firstItem.profile_link || "/thu-vien"}
                        >
                            <Image
                                alt={firstItem.name}
                                className="rounded-2xl object-cover"
                                fill
                                src={firstItem?.image}
                            />

                            {firstItem.name && <Info item={firstItem} />}
                        </Link>

                        <div className="flex-1 grid grid-cols-2 gap-6">
                            {remainingItems.map((item, index) => (
                                <Link
                                    className="relative"
                                    href={item.profile_link || "/thu-vien"}
                                    key={index}
                                >
                                    <Image
                                        alt={item.name}
                                        className="rounded-2xl object-cover"
                                        fill
                                        src={item.image}
                                    />

                                    {item.name && <Info item={item} />}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="block lg:hidden">
                <div className="max-w-container overflow-auto">
                    <div className="flex gap-5">
                        {items.map((item, index) => (
                            <div
                                className="relative flex-1 aspect-square w-[320px] h-[320px]"
                                key={index}
                            >
                                <Image
                                    alt={item.name}
                                    className="rounded-2xl object-cover"
                                    fill
                                    src={item.image}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {linkAll && (
                <div className="text-center">
                    <a
                        className="mt-6 mx-auto btn btn-outline rounded-full btn-primary group px-6"
                        href={linkAll}
                        rel="noreferrer"
                        role="button"
                        target="_blank"
                    >
                        <SpanLang className="font-semibold text-lg group-hover:text-white">
                            Xem thêm
                        </SpanLang>
                    </a>
                </div>
            )}
        </div>
    );
}
