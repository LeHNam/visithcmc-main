"use client";

import { useEffect, useState } from "react";

import Months from "@/app/[locale]/(home)/Events/Months";
import EventCard from "@/components/shared/EventCard";
import Loading from "@/components/shared/Loading";
import SpanLang from "@/components/shared/Locales/SpanLang";
import MySlider from "@/components/shared/MySlider";
import useSWR from "@/hooks/useLocaleSWR";
import { getList } from "@/service/http/common";
import { getDateInMonth } from "@/utils/common";

export default function HomeEvents({ site }) {
    const { event_title } = site;
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [activeMonth, setActiveMonth] = useState(new Date().getMonth() + 1);
    const { data, isLoading } = useSWR(
        ["events", activeMonth, currentYear],
        async () => {
            return getList("events", {
                filter: `start_time >= "${getDateInMonth(activeMonth, false, currentYear)}" && start_time <= "${getDateInMonth(
                    activeMonth,
                    true,
                    currentYear,
                )}"`,
                locale: site.locale,
            });
        },
    );

    useEffect(() => {
        /*
         * Change month by the year
         * if current year is this year, set month to current month
         * else set month to 1
         */
        if (currentYear === new Date().getFullYear()) {
            setActiveMonth(new Date().getMonth() + 1);
        } else {
            setActiveMonth(1);
        }
    }, [currentYear]);

    useEffect(() => {
        window.updateCue?.();

        if (data) {
            const currentMonth = new Date().getMonth() + 1;

            // Find nearest month with events
            if (
                !data.items.some((item) => {
                    const eventMonth = new Date(item.start_time).getMonth() + 1;

                    return eventMonth === currentMonth;
                })
            ) {
                for (let month = 1; month <= 12; month += 1) {
                    if (
                        data.items.some((item) => {
                            const eventMonth =
                                new Date(item.start_time).getMonth() + 1;

                            return eventMonth === month;
                        })
                    ) {
                        setActiveMonth(month);
                        break;
                    }
                }
            } else {
                setActiveMonth(currentMonth);
            }
        }
    }, [data]);

    return (
        <section className="container py-10 lg:py-24 space-y-10 px">
            {event_title && (
                <h2
                    className="text-2xl lg:text-6xl font-normal text-center"
                    data-cue="fadeInUp"
                    data-group="h4"
                >
                    {event_title}
                </h2>
            )}
            <div className="flex flex-col lg:flex-row gap-5">
                <Months
                    activeMonth={activeMonth}
                    currentYear={currentYear}
                    onChange={setActiveMonth}
                    setCurrentYear={setCurrentYear}
                    title={event_title}
                />

                <div className="flex-1 w-full lg:w-1/2">
                    {isLoading ? (
                        <Loading />
                    ) : (
                        <>
                            {data?.items?.length === 0 && (
                                <div
                                    className="text-center lg:text-2xl font-normal flex flex-col items-center justify-center space-y-4 py-20"
                                    data-cue="fadeInUp"
                                    data-group="h4"
                                >
                                    <svg
                                        className="size-24 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5m-6.75-6h2.25m-9 2.25h4.5m.002-2.25h.005v.006H12v-.006Zm-.001 4.5h.006v.006h-.006v-.005Zm-2.25.001h.005v.006H9.75v-.006Zm-2.25 0h.005v.005h-.006v-.005Zm6.75-2.247h.005v.005h-.005v-.005Zm0 2.247h.006v.006h-.006v-.006Zm2.25-2.248h.006V15H16.5v-.005Z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>

                                    <SpanLang
                                        params={{
                                            activeMonth,
                                        }}
                                    >
                                        Không có sự kiện nào
                                    </SpanLang>
                                </div>
                            )}

                            <MySlider
                                className="!pb-10"
                                hasNavigation={data?.items?.length > 1}
                                items={data?.items ?? []}
                                renderItem={(item) => (
                                    <EventCard
                                        data-cue="fadeInUp"
                                        data-group="h4"
                                        item={item}
                                    />
                                )}
                                slidesPerView={1}
                                spaceBetween={40}
                            />
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
