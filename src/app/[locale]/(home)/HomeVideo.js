"use client";
import dynamic from "next/dynamic";

const YoutubeBackground = dynamic(
    () => import("@/components/shared/YoutubeBackgroundVideo"),
    {
        ssr: false,
    },
);

export default function HomeVideo({ site }) {
    const { video } = site;

    return (
        <div
            className="relative mt-[74px] lg:mt-0"
            data-cue="fadeInUp"
            data-group="h2"
        >
            <div className="absolute hidden lg:block inset-0 bg-gradient-to-b from-[#000] h-1/2 to-transparent z-10" />

            <div className="w-full relative">
                <YoutubeBackground
                    aspectRatio="16:9"
                    className="w-full !h-[211px] lg:!h-screen"
                    videoId="IrT2foojEaU"
                />
            </div>
        </div>
    );
}
