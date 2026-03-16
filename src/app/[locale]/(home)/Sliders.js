"use client";

import Link from "next/link";

import Image from "@/components/shared/Image";
import MySlider from "@/components/shared/MySlider";

export default function HomeSliders({ site }) {
    const { sliders } = site;

    return (
        <div className="container px" data-cue="fadeInUp" data-group="h2">
            <MySlider
                className="pagination-center pagination-down"
                items={sliders}
                renderItem={(item) => (
                    <Link href={item.link || "/"} title={item.title}>
                        <Image
                            alt={item.title}
                            className="rounded-lg w-full aspect-video"
                            height={1400}
                            src={item.image}
                            width={1400}
                        />
                    </Link>
                )}
            />
        </div>
    );
}
