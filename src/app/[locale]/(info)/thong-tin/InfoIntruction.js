"use client";

import Image from "@/components/shared/Image";
import { replaceBreaks } from "@/utils/common";

export default function InfoIntroduction({ site }) {
    const {
        instruction_title,
        instruction_content,
        instruction_items,
        instruction_image,
    } = site;

    return (
        <section className="py-10 lg:py-24 container space-y-5 lg:space-y-14 px">
            <h2
                className="text-center text-3xl lg:text-6xl font-normal mb-0 lg:mb-20"
                dangerouslySetInnerHTML={{
                    __html: replaceBreaks(instruction_title),
                }}
            />

            <div className="flex flex-col lg:flex-row gap-5  lg:gap-10 bg-gray-50 min-h-[522px]">
                <div className="flex-1">
                    <Image
                        alt="instruction"
                        className="w-full h-full object-cover rounded-sm"
                        height={800}
                        src={instruction_image}
                        width={800}
                    />
                </div>
                <div className="flex items-center justify-center p-5 flex-1">
                    <div
                        className="fr-view"
                        dangerouslySetInnerHTML={{
                            __html: instruction_content,
                        }}
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
                {instruction_items?.map((item, index) => (
                    <div
                        className="flex flex-col items-center gap-3"
                        key={index}
                    >
                        <div className="border-red-600 rounded-full w-[75px] h-[75px] lg:w-[130px] lg:h-[130px] border flex items-center justify-center">
                            <Image
                                alt="instruction"
                                className=""
                                height={40}
                                src={item.icon}
                                width={40}
                            />
                        </div>
                        <h3 className="text-lg lg:text-xl font-semibold">
                            {item.name}
                        </h3>
                        <p className="text-center font-light">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
