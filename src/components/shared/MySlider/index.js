"use client";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import useProgressPagination from "@/components/shared/MySlider/useProgressPagination";

import SliderNavigation from "./SliderNavigation";

const DEFAULT_MODULES = [];

export default function MySlider({
    children,
    items,
    renderItem,
    slidesPerView = 1,
    spaceBetween = 0,
    modules = DEFAULT_MODULES,
    breakpoints = null,
    itemClass,
    className,
    centeredSlides = false,
    slideClassName = "",
    paginationClassName = "pagination-swiper-up",
    useCircleProgress = true,
    hasNavigation = false,
    ...props
}) {
    const paginationProps = useProgressPagination({
        className,
    });

    return (
        <Swiper
            autoplay={{
                delay: 5000,
                disableOnInteraction: false,
            }}
            breakpoints={breakpoints}
            centeredSlides={centeredSlides}
            className={`${className} ${!useCircleProgress ? "normal-pagination" : ""}`}
            modules={[Autoplay, Pagination, Navigation, ...modules]}
            pagination={{
                clickable: true,
            }}
            slidesPerView={slidesPerView}
            spaceBetween={spaceBetween}
            {...(useCircleProgress ? paginationProps : {})}
            {...props}
        >
            {items?.map((item, index) => (
                <SwiperSlide className={itemClass} key={index}>
                    {renderItem?.(item)}
                </SwiperSlide>
            ))}

            {hasNavigation && (
                <SliderNavigation className="swiper-up__navigation" />
            )}

            {useCircleProgress && (
                <div
                    className={`swiper-pagination swiper-up__pagination ${paginationClassName}`}
                />
            )}
        </Swiper>
    );
}
