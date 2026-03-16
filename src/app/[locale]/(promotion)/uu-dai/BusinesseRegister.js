"use client";
import { useState } from "react";

import RegisterPopup from "@/app/[locale]/(promotion)/uu-dai/RegisterPopup";
import { useAppContext } from "@/components/layout/AppContext";
import Image from "@/components/shared/Image";
import SpanLang from "@/components/shared/Locales/SpanLang";

export default function BusinessRegister() {
    const { settings } = useAppContext();
    const [showRegister, setShowRegister] = useState(false);

    return (
        <>
            <div className="flex gap-10 p-5 lg:p-10 items-center text-left relative rounded-lg overflow-hidden">
                <Image
                    alt="Business Background"
                    className="z-0 object-cover pointer-events-none"
                    fill
                    src="/assets/business-bg.png"
                />
                <div className="flex-1 space-y-5 relative">
                    <h3 className="text-xl lg:text-4xl !leading-normal font-normal text-[#002D7E]">
                        <SpanLang>
                            Hợp Tác Cùng #VibrantHoChiMinhCity – Mang Ưu Đãi Tốt
                            Nhất Đến Du Khách!
                        </SpanLang>
                    </h3>
                    <p>
                        <SpanLang>
                            Bạn là doanh nghiệp du lịch? Cùng hợp tác với
                            #VibrantHoChiMinhCity để mang đến những ưu đãi hấp
                            dẫn và trải nghiệm tuyệt vời nhất cho du khách ngay
                            hôm nay!
                        </SpanLang>
                    </p>

                    <a
                        className="btn btn-red px-6"
                        onClick={(e) => {
                            e.preventDefault();
                            setShowRegister(true);
                        }}
                        role="button"
                    >
                        <SpanLang>Đăng ký hợp tác</SpanLang>
                    </a>
                </div>

                <div className="w-full lg:w-1/2 relative p-20 hidden lg:block">
                    <Image
                        alt="Business Register"
                        className="h-auto w-full"
                        height={507}
                        src={settings.site_logo_dark}
                        width={208}
                    />
                </div>
            </div>

            {showRegister && (
                <RegisterPopup onClose={() => setShowRegister(false)} />
            )}
        </>
    );
}
