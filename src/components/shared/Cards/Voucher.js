"use client";

import classNames from "classnames";
import { Calendar } from "iconsax-reactjs";
import { useState } from "react";

import Image from "@/components/shared/Image";
import VoucherPopup from "@/components/shared/VoucherPopup";
import { capitalize, formatMoney, formatStartEnd } from "@/utils/common";

export default function Voucher({ voucher }) {
    const [showDetail, setShowDetail] = useState(false);

    return (
        <>
            <div
                className={classNames(
                    "relative rounded-2xl overflow-hidden",
                    "min-h-[488px] cursor-pointer",
                    "text-left",
                )}
                data-cue="fadeInUp"
                data-group="voucher"
                onClick={() => {
                    setShowDetail(true);
                }}
            >
                <Image
                    alt={voucher.name}
                    className="h-full w-full object-cover"
                    fill
                    src={voucher.image}
                />

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white bg-gradient-to-t from-black to-transparent min-h-[100px] rounded-b-2xl flex flex-col justify-end items-start">
                    <p className="bg-blue-100 text-[#002D7E] py-1 px-3 rounded-2xl text-xs mb-2 inline-flex items-center gap-1">
                        <Calendar size={18} />
                        {formatStartEnd(voucher.start_date, voucher.end_date)}
                    </p>
                    <h3 className="">{capitalize(voucher.name)}</h3>
                    <p className="text-2xl">
                        <span>{formatMoney(voucher.price)}đ</span>
                    </p>
                </div>
            </div>

            {showDetail && (
                <VoucherPopup
                    onClose={() => setShowDetail(false)}
                    voucher={voucher}
                />
            )}
        </>
    );
}
