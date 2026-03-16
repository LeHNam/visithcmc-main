import classNames from "classnames";
import { ArrowLeft2, ArrowRight2 } from "iconsax-reactjs";
import { useEffect, useMemo, useRef, useState } from "react";

import Image from "@/components/shared/Image";
import { useCurrentLocale } from "@/locales/client";
import { getList } from "@/service/http/common";
import { appendZero, getDateInMonth } from "@/utils/common";

const englishMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

const getAllMonths = (locale = "vi", year = new Date().getFullYear()) => {
    const months = [];

    for (let i = 0; i < 12; i += 1) {
        const date = new Date();

        date.setFullYear(year);
        date.setMonth(i);

        const label =
            locale === "vi" ? `Tháng ${appendZero(i + 1)}` : englishMonths[i];

        months.push({
            name: date.toLocaleString("default", { month: "long" }),
            value: i + 1,
            label,
        });
    }

    return months;
};

export default function Months({
    activeMonth = new Date().getMonth() + 1,
    onChange,
    currentYear,
    setCurrentYear,
}) {
    const currentLocale = useCurrentLocale();
    const months = useMemo(
        () => getAllMonths(currentLocale, currentYear),
        [currentYear],
    );
    const containerRef = useRef(null);
    const activeRef = useRef(null);

    const [hasDataArray, setHasDataArray] = useState([]);

    useEffect(() => {
        const m = getAllMonths(currentLocale, currentYear);

        setHasDataArray([]);

        m.forEach((month) => {
            getList("events", {
                filter: `start_time >= "${getDateInMonth(month.value, false, currentYear)}" && start_time <= "${getDateInMonth(
                    month.value,
                    true,
                    currentYear,
                )}"`,
                perPage: 1,
                skipTotal: 1,
            }).then((data) => {
                console.log("data", data);
                setHasDataArray((prev) => [
                    ...prev,
                    {
                        month: month.value,
                        hasData: data?.items?.length > 0,
                        count: data?.items?.length,
                    },
                ]);
            });
        });
    }, [currentYear]);

    const handleChangeYear = (year) => {
        setCurrentYear(year);
    };

    return (
        <div
            className="flex-1 bg-gray-100 rounded-lg p-5"
            data-cue="fadeInUp"
            data-group="h4"
        >
            <div className="flex items-center justify-center lg:justify-between mb-6">
                <p className="text-2xl font-normal">{currentYear}</p>
                <div
                    className={classNames(
                        "flex gap-3 items-center justify-between",
                        "lg:relative absolute lg:w-auto w-full px-5 lg:px-0",
                    )}
                >
                    <button
                        className="btn-icon"
                        onClick={() => handleChangeYear(currentYear - 1)}
                        type="button"
                    >
                        <ArrowLeft2 size={24} />
                    </button>

                    <button
                        className="btn-icon"
                        onClick={() => handleChangeYear(currentYear + 1)}
                        type="button"
                    >
                        <ArrowRight2 size={24} />
                    </button>
                </div>
            </div>
            <div
                className="flex overflow-x-auto gap-2 lg:gap-5 months no-scrollbar lg:grid lg:grid-cols-3 lg:overflow-visible"
                ref={containerRef}
            >
                {months.map((month, index) => {
                    const hasData = hasDataArray.find(
                        (item) => item.month === month.value,
                    )?.hasData;

                    const count = hasDataArray.find(
                        (item) => item.month === month.value,
                    )?.count;

                    return (
                        <div
                            className={classNames(
                                "month py-2 px-5 uppercase font-light rounded-full whitespace-nowrap flex-shrink-0",
                                "cursor-pointer transition-all duration-300",
                                "flex items-center justify-center flex-1",
                                "text-center relative",
                                {
                                    "btn-red text-white shadow-md":
                                        activeMonth === month.value,
                                    "bg-white hover:btn-red shadow-md":
                                        activeMonth !== month.value,
                                    "opacity-40 pointer-events-none": !hasData,
                                },
                            )}
                            key={index}
                            onClick={() => onChange(month.value)}
                            ref={month.value === activeMonth ? activeRef : null}
                            title={month.label}
                        >
                            {hasData && (
                                <Image
                                    alt="Star"
                                    className="w-6 h-6 mr-2 flex-none absolute left-4"
                                    height={20}
                                    src="/assets/star.svg"
                                    width={20}
                                />
                            )}

                            <span className="text-xs lg:text-[14px]">
                                {month.label}
                            </span>

                            {/* Badge count */}
                            {hasData && (
                                <span
                                    className={classNames(
                                        "bg-gray-200 text-black p-3 w-4 h-4 flex items-center justify-center rounded-full",
                                        "absolute right-2",
                                        "text-sm font-medium",
                                    )}
                                >
                                    {count}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
