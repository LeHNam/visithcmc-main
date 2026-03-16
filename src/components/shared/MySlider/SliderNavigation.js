import { ArrowLeft2, ArrowRight2 } from "iconsax-reactjs";
import { useSwiper } from "swiper/react";

export default function SliderNavigation({ className }) {
    const swiper = useSwiper();

    return (
        <div
            className={`pointer-events-none absolute left-0 top-1/2 z-10 flex w-full -translate-y-1/2 items-center justify-between px-4 ${className}`}
        >
            <button
                className="btn btn-circle pointer-events-auto border-none bg-white/80 text-black backdrop-blur-sm hover:bg-black/40"
                onClick={() => swiper.slidePrev()}
                type="button"
            >
                <ArrowLeft2 size="20" />
            </button>
            <button
                className="btn btn-circle pointer-events-auto border-none bg-white/80 text-black backdrop-blur-sm hover:bg-black/40"
                onClick={() => swiper.slideNext()}
                type="button"
            >
                <ArrowRight2 size="20" />
            </button>
        </div>
    );
}
