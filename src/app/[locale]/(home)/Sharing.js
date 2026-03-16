"use client";

import { useMemo } from "react";

import GalleryImages from "@/components/shared/GalleryImages";
import Image from "@/components/shared/Image";
import useSWR from "@/hooks/useLocaleSWR";
import { getList } from "@/service/http/common";
import { replaceWithHash } from "@/utils/common";

export default function HomeSharing({ site }) {
    const { sharing_title, sharing_heading } = site;
    const { data } = useSWR("all-sharing", async () => {
        return getList("sharing", {
            page: 1,
            perPage: 5,
        });
    });

    console.log("firstItem", data);

    return (
        <section className="container py-10 lg:py-24 space-y-10 px">
            <div className="flex flex-col lg:flex-row items-start">
                <h2 className="text-3xl lg:text-6xl font-normal flex-none whitespace-nowrap mr-16">
                    {sharing_heading}
                </h2>

                <div className="flex-1" />

                <div className="flex justify-end items-start">
                    <svg
                        className="flex-none -mt-16 absolute right-0 lg:relative"
                        fill="none"
                        height="149"
                        viewBox="0 0 149 149"
                        width="149"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <g clipPath="url(#clip0_89_6346)" opacity="0.1">
                            <path
                                d="M28.4528 107.534C22.0582 100.742 18.625 93.1246 18.625 80.7762C18.625 59.047 33.8789 39.5715 56.0612 29.9424L61.6053 38.4975C40.9005 49.6973 36.8527 64.231 35.2385 73.3945C38.5724 71.6686 42.9368 71.0664 47.2144 71.4637C58.4142 72.5005 67.2425 81.695 67.2425 93.1246C67.2425 98.8875 64.9531 104.414 60.8781 108.489C56.8031 112.564 51.2762 114.854 45.5133 114.854C42.3263 114.826 39.1767 114.164 36.2477 112.908C33.3188 111.651 30.6691 109.824 28.4528 107.534ZM90.5361 107.534C84.1415 100.742 80.7083 93.1246 80.7083 80.7762C80.7083 59.047 95.9622 39.5715 118.145 29.9424L123.689 38.4975C102.984 49.6973 98.936 64.231 97.3218 73.3945C100.656 71.6686 105.02 71.0664 109.298 71.4637C120.498 72.5005 129.326 81.695 129.326 93.1246C129.326 98.8875 127.036 104.414 122.961 108.489C118.886 112.564 113.36 114.854 107.597 114.854C104.41 114.826 101.26 114.164 98.3311 112.908C95.4021 111.651 92.7524 109.824 90.5361 107.534Z"
                                fill="#002D7E"
                            />
                        </g>
                        <defs>
                            <clipPath id="clip0_89_6346">
                                <rect fill="white" height="149" width="149" />
                            </clipPath>
                        </defs>
                    </svg>
                    <p
                        className="text-2xl lg:text-5xl font-light"
                        dangerouslySetInnerHTML={{
                            __html: replaceWithHash(sharing_title),
                        }}
                    />
                </div>
            </div>

            <GalleryImages
                items={data?.items || []}
                linkAll="https://www.instagram.com/visit.hochiminhcity/"
            />
        </section>
    );
}
