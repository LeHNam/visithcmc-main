"use client";

import CountUp from "react-countup";

import Image from "@/components/shared/Image";
import InlineIcon from "@/components/shared/InlineIcon";
import { replaceString } from "@/utils/common";
export default function HomeWelcome({ site }) {
    const { welcome_title, welcome_content, welcome_image, welcome_numbers } =
        site;

    return (
        <section className="container py-16 lg:py-24 px">
            <div className="flex flex-col lg:flex-row gap-2">
                <div className="flex-1">
                    <div className="font-medium lg:space-y-3">
                        <p
                            className="text-2xl lg:text-4xl xl:text-5xl text-red-500 uppercase flex gap-10 items-center"
                            dangerouslySetInnerHTML={{
                                __html: replaceString(
                                    welcome_title[0].line_1,
                                    "image",
                                    "<img style='width: 140px' src='/assets/imgs/a.svg' alt='Line 1' />",
                                ),
                            }}
                            data-cue="fadeInUp"
                            data-group="h2"
                        />
                        <p
                            className="text-2xl lg:text-4xl xl:text-5xl text-black"
                            data-cue="fadeInUp"
                            data-group="h2"
                        >
                            {welcome_title[0].line_2}
                        </p>
                        {welcome_title[0].line_3 ? (
                            <p
                                className="text-2xl lg:text-4xl xl:text-5xl text-black"
                                data-cue="fadeInUp"
                                data-group="h2"
                            >
                                {welcome_title[0].line_3}
                            </p>
                        ) : null}
                    </div>
                </div>

                <div
                    className="w-full lg:w-2/5 font-normal fr-view-mini"
                    dangerouslySetInnerHTML={{ __html: welcome_content }}
                    data-cue="fadeInUp"
                    data-group="h2"
                />
            </div>

            <div className="flex flex-col lg:flex-row gap-5 lg:items-center mt-10 p-0 bg-white lg:bg-gray-50">
                <div className="flex-1" data-cue="slideInLeft" data-group="h2">
                    <Image
                        alt="welcome"
                        height={600}
                        src={welcome_image}
                        width={600}
                    />
                </div>

                <div
                    className="flex-1 gap-2 lg:gap-5 grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 px-0 lg:px-14"
                    data-cue="slideInRight"
                    data-group="h2"
                >
                    {welcome_numbers.map((item, index) => (
                        <div
                            className="flex-1 py-2 flex flex-col lg:flex-row gap-0 lg:gap-3 lg:block space-y-1"
                            key={index}
                        >
                            <InlineIcon icon={item.icon} />

                            <div>
                                <p className="text-3xl lg:text-4xl font-medium">
                                    <CountUp
                                        className=""
                                        enableScrollSpy
                                        end={Number(item.number)}
                                        suffix="+"
                                    />
                                </p>
                                <p className="text-black font-light">
                                    {item.name}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
