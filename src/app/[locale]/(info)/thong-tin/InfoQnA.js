"use client";

import classNames from "classnames";
import { useState } from "react";

import SpanLang from "@/components/shared/Locales/SpanLang";

export default function InfoQnA({ site }) {
    const { qna } = site;
    const [active, setActive] = useState(0);

    const handleClick = (index) => {
        setActive(index);
    };

    return (
        <section className="container py-0 lg:py-24 space-y-4 lg:space-y-10 text-center px">
            <h2
                className="text-3xl lg:text-6xl font-normal text-center pb-0 lg:pb-5"
                data-cue="fadeInUp"
                data-group="h3"
            >
                <SpanLang>Câu hỏi thường gặp</SpanLang>
            </h2>

            <div className="text-left max-w-[748px] m-auto">
                {qna.map((item, index) => (
                    <div
                        className="cursor-pointer py-3 lg:py-4 px-4 lg:px-6 border rounded-lg mb-2 lg:mb-4"
                        key={index}
                        onClick={() => handleClick(index)}
                    >
                        <div className="flex justify-between items-center">
                            <h3
                                className={classNames(
                                    "text[14px] lg:text-lg font-semibold",
                                    {
                                        "text-primary": active === index,
                                    },
                                )}
                            >
                                {item.title}
                            </h3>
                            <span
                                className={classNames("text-xl", {
                                    "text-primary": active === index,
                                    "text-gray-500": active !== index,
                                })}
                            >
                                {active === index ? (
                                    <svg
                                        fill="none"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        width="24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <g clipPath="url(#clip0_997_108082)">
                                            <path
                                                d="M5 12H19"
                                                stroke="#727272"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                            />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_997_108082">
                                                <rect
                                                    fill="white"
                                                    height="24"
                                                    width="24"
                                                />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                ) : (
                                    <svg
                                        fill="none"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        width="24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M12 5V19"
                                            stroke="#E3001B"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                        />
                                        <path
                                            d="M5 12H19"
                                            stroke="#E3001B"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                        />
                                    </svg>
                                )}
                            </span>
                        </div>
                        {active === index && (
                            <div
                                className="mt-2 text-gray-700 fr-view"
                                dangerouslySetInnerHTML={{
                                    __html: item.description,
                                }}
                            />
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
