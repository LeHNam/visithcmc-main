"use client";

import Voucher from "@/components/shared/Cards/Voucher";
import Image from "@/components/shared/Image";
import InlineIcon from "@/components/shared/InlineIcon";
import Loading from "@/components/shared/Loading";
import useAnimated from "@/hooks/useAnimated";
import useSWR from "@/hooks/useLocaleSWR";
import { getAllVouchers } from "@/service/http/voucher";

export default function PromotionCategory({ category, area, price }) {
    const { data, isLoading } = useSWR(
        [`voucher/${category.id}`, area, price],
        () => {
            const filters = [`category = "${category.id}"`];

            if (area && area !== "all") {
                filters.push(`area = "${area}"`);
            }

            return getAllVouchers({
                filter: filters.join(" && "),
                perPage: 6,
                page: 1,
                sort:
                    !price || price === "all"
                        ? ""
                        : price === "Từ thấp đến cao"
                          ? "price"
                          : "-price",
            });
        },
    );

    useAnimated([data]);

    return (
        <div>
            {isLoading ? (
                <Loading />
            ) : data?.items?.length > 0 ? (
                <>
                    <div className="relative p-8 lg:p-12 text-white text-xl lg:text-3xl lg:rounded-xl">
                        <Image
                            alt={category.name}
                            className="w-full h-full object-cover z-0 lg:rounded-xl"
                            fill
                            src={category.image}
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-[#005993] to-transparent lg:rounded-xl" />

                        <h2 className="flex items-center gap-3 z-1 relative">
                            <InlineIcon
                                className="icon-size-4"
                                icon={category.icon}
                            />

                            <span>{category.name}</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-8 px">
                        {data?.items.map((voucher) => (
                            <Voucher key={voucher.id} voucher={voucher} />
                        ))}
                    </div>
                </>
            ) : null}
        </div>
    );
}
