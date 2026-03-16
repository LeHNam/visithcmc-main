"use client";

import classNames from "classnames";
import { useMemo, useState } from "react";

import DistrictMap from "@/app/[locale]/(home)/District/partials/Map";
import LocationSlider from "@/app/[locale]/(home)/District/partials/Slider";
import SpanLang from "@/components/shared/Locales/SpanLang";

// eslint-disable-next-line complexity
export default function Districts({
    activeDistrict = "",
    districts,
    handleSelectDistrict,
    showFull,
    setShowFull,
}) {
    const currentDistrict = useMemo(() => {
        return !districts ? {} : districts[activeDistrict];
    }, [activeDistrict, districts]);

    return (
        <div className="flex flex-col lg:flex-row gap-5 pt-12 px">
            <div
                className={classNames("space-y-5", {
                    "text-center": showFull,
                    "w-full lg:w-1/2": !showFull,
                    "w-full": showFull,
                })}
            >
                <div
                    className={classNames("district-info space-y-5", {
                        "opacity-0 max-h-0": showFull,
                        "transition-all delay-300 duration-300": !showFull,
                    })}
                >
                    <h4 className="text-2xl">
                        {currentDistrict?.name || "Chọn quận/huyện"}
                    </h4>
                    <p className="font-light text-white/80">
                        {currentDistrict?.description}
                    </p>
                </div>

                <div
                    className={classNames(
                        "relative hidden lg:inline-block",
                        "m-auto overflow-hidden",
                        {
                            "map-detail": !showFull,
                        },
                    )}
                    id="root-map"
                >
                    <DistrictMap
                        active={activeDistrict}
                        isFull={showFull}
                        onChangeFull={setShowFull}
                        onSelectDistrict={handleSelectDistrict}
                    />

                    <span
                        className="absolute pointer-events-none pin tooltip tooltip-top"
                        id="pin"
                        style={{ display: "none" }}
                    >
                        <svg
                            fill="none"
                            height="32"
                            viewBox="0 0 32 32"
                            width="32"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <g id="location 8">
                                <g id="Group">
                                    <g id="1690119516452-8396557_Iconly/Bold/Location">
                                        <path
                                            d="M15.9907 2.6665C22.208 2.6665 27.3334 7.62384 27.3334 13.7572C27.3334 16.8478 26.2094 19.7172 24.36 22.1492C22.3098 24.8415 19.8105 27.16 16.972 29.0025C16.324 29.4265 15.7387 29.4585 15.0267 29.0025C12.1815 27.169 9.6812 24.8492 7.64002 22.1492C5.79069 19.7172 4.66669 16.8478 4.66669 13.7572C4.66669 7.62384 9.79202 2.6665 15.9907 2.6665ZM15.9907 10.3692C15.0022 10.3741 14.0556 10.769 13.3567 11.4681C12.6579 12.1673 12.2632 13.114 12.2587 14.1025C12.2587 16.1558 13.936 17.7732 15.992 17.7732C18.048 17.7732 19.7414 16.1572 19.7414 14.1025C19.7414 12.0625 18.048 10.3692 15.9907 10.3692Z"
                                            fill="currentColor"
                                            id="1690119516452-8396557_Location"
                                        />
                                    </g>
                                </g>
                            </g>
                        </svg>
                    </span>
                </div>
            </div>

            {!showFull && (
                <div className="w-full lg:w-1/2">
                    {currentDistrict && (
                        <LocationSlider districtId={currentDistrict.id} />
                    )}
                </div>
            )}
        </div>
    );
}
