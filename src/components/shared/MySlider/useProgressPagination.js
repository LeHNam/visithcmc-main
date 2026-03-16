import { useState } from "react";

const useProgressPagination = ({ swiperDuration = 5000, className = "" }) => {
    const [isFirst, setIsFirst] = useState(true);
    const renderPagination = (swiper) => {
        const { bullets } = swiper.pagination;

        console.log("bullets", bullets);

        bullets.forEach((el, index) => {
            el.innerHTML = `
        <svg class="pagination-swiper-up__svg" width="24" height="24" viewBox="0 0 24 24">
          <circle class="pagination-swiper-up__bg" r="10" cx="12" cy="12" fill="none" stroke-width="2" />
          <circle class="pagination-swiper-up__progress" r="10" cx="12" cy="12" fill="none" stroke-width="3" />
        </svg>
      `;

            const circleProgress = el.querySelector(
                ".pagination-swiper-up__progress",
            );
            const circleRadius = circleProgress.getAttribute("r");
            const circleLength = 2 * Math.PI * circleRadius;

            circleProgress.style.setProperty(
                "--stroke-dasharray",
                circleLength,
            );
            circleProgress.style.setProperty(
                "--stroke-dashoffset",
                circleLength,
            );
            document.documentElement.style.setProperty(
                "--duration-filling",
                `${swiperDuration}ms`,
            );

            if (index === 0) {
                el.classList.add("active-first");
            }
        });
    };

    const handleSlideChange = (swiper) => {
        if (isFirst) {
            swiper.pagination.bullets.forEach((bullet) => {
                bullet.classList.remove("active-first");
            });
            setIsFirst(false);
        }
    };

    const handleSlideChangeTransitionEnd = (swiper) => {
        swiper.pagination.bullets.forEach((bullet) => {
            bullet.classList.remove("slide-change-active");
        });
        const activeBullet = swiper.pagination.bullets[swiper.activeIndex];

        if (activeBullet) activeBullet.classList.add("slide-change-active");
    };

    return {
        pagination: {
            el: ".swiper-up__pagination",
            type: "bullets",
            clickable: true,
        },
        onSlideChange: handleSlideChange,
        onSlideChangeTransitionEnd: handleSlideChangeTransitionEnd,
        className: `swiper-up ${className}`,
        onInit: renderPagination,
    };
};

export default useProgressPagination;
