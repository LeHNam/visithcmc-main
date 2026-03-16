"use client";

import Image from "@/components/shared/Image";
import MySlider from "@/components/shared/MySlider";
import { replaceBreaks } from "@/utils/common";

export default function InfoWelcome({ site }) {
    const { welcome_title, welcome_dest, welcome_gallery } = site;

    return (
        <section className="pt-10 lg:pt-24 space-y-10 px-2 lg:px-10">
            <div className="max-w-[1008px] text-center mx-auto">
                <h2
                    className="text-2xl lg:text-6xl"
                    dangerouslySetInnerHTML={{
                        __html: replaceBreaks(welcome_title),
                    }}
                />

                <p className="font-light text-[14px] lg:text-lg pt-4">
                    {welcome_dest}
                </p>
            </div>

            <MySlider
                centeredSlides
                className="pagination-center pagination-down centered-slides"
                itemClass="!w-[90%] lg:!w-[calc((100%/2))] !h-[300px] lg:!h-[670px] p-3"
                items={welcome_gallery}
                loop
                paginationClassName=""
                renderItem={(item) => (
                    <Image
                        alt="slider"
                        className="object-cover h-full w-full rounded-xl"
                        height={600}
                        src={item}
                        width={600}
                    />
                )}
                slidesPerView="auto"
                spaceBetween={0}
                useCircleProgress={false}
            />
        </section>
    );
}
