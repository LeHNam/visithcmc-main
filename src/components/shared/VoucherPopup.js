import { XMarkIcon } from "@heroicons/react/24/outline";
import { Calendar, Global, Location } from "iconsax-reactjs";
import { useRef } from "react";

import Image from "@/components/shared/Image";
import MySlider from "@/components/shared/MySlider";
import { PortalComponent } from "@/components/shared/Portal";
import useClickOutside from "@/hooks/useClickOutside";
import { formatStartEnd } from "@/utils/common";
export default function VoucherPopup({ voucher, onClose }) {
    const ref = useRef(null);

    useClickOutside(ref, onClose);

    console.log(voucher);

    return (
        <PortalComponent>
            <div className="bg-black/20 fixed top-0 left-0 w-full h-full z-50 flex items-start lg:items-center justify-center">
                <a
                    className="absolute top-5 right-5 z-50"
                    onClick={onClose}
                    role="button"
                >
                    <XMarkIcon className="h-10 w-10 p-2 text-white hover:text-gray-700 bg-black/50 rounded-full transition-colors" />
                </a>

                <div
                    className="bg-white rounded-lg shadow-lg p-2 w-full h-screen lg:h-auto lg:w-[90%] max-w-[1268px] flex flex-col lg:flex-row gap-5"
                    ref={ref}
                >
                    <div className="flex-1 overflow-hidden">
                        <MySlider
                            className="pagination-center"
                            items={voucher.gallery}
                            renderItem={(item) => (
                                <div className="w-full h-[303px] lg:h-[606px] relative">
                                    <Image
                                        alt={item}
                                        className="w-full h-full object-cover rounded-lg"
                                        height={500}
                                        src={item}
                                        width={500}
                                    />
                                </div>
                            )}
                        />
                    </div>

                    <div className="flex-1 py-12 space-y-3">
                        <p className="bg-[#F1F6FF] border-[#D9E6FF] text-[#002D7E] border py-1 px-3 rounded-2xl mb-2 inline-flex items-center gap-1">
                            <Calendar size={24} />
                            {formatStartEnd(
                                voucher.start_date,
                                voucher.end_date,
                            )}
                        </p>

                        <h3 className="text-3xl font-medium uppercase mb-2">
                            {voucher.name}
                        </h3>

                        <p className="flex items-center gap-1 text-gray-500">
                            <Location size={20} />
                            <span className="font-light">
                                {voucher.address}
                            </span>
                        </p>

                        <p className="flex items-center gap-1 text-gray-500">
                            <Global size={20} />
                            <span className="font-light">{voucher.url}</span>
                        </p>

                        <div
                            className=""
                            dangerouslySetInnerHTML={{
                                __html: voucher.content,
                            }}
                        />
                    </div>
                </div>
            </div>
        </PortalComponent>
    );
}
