"use client";

import Image from "@/components/shared/Image";
import Loading from "@/components/shared/Loading";
import MySlider from "@/components/shared/MySlider";
import FadeUp from "@/components/shared/Transitions/FadeUp";
import useSWR from "@/hooks/useLocaleSWR";
import { getList } from "@/service/http/common";
import { sleep } from "@/utils/common";

export default function LocationSlider({ districtId }) {
    const { data, isLoading } = useSWR(`location-${districtId}`, async () => {
        await sleep(500);

        return getList("locations", {
            page: -1,
            filter: `district="${districtId}"`,
        });
    });

    console.log("data", data);

    return (
        <div className="mt-10 h-full">
            {isLoading ? (
                <Loading />
            ) : (
                <FadeUp>
                    <MySlider
                        autoplay={false}
                        className="full-w-container-2"
                        itemClass="lg:!w-[761px]"
                        items={data || []}
                        renderItem={(item) => (
                            <div className="w-full lg:w-[761px]">
                                <Image
                                    alt={item.name}
                                    className="w-full h-[300px] lg:h-[480px] object-cover"
                                    height={500}
                                    src={item.image}
                                    width={500}
                                />

                                <p className="font-light text-white/60 mt-5 slide-dest">
                                    {item.description}
                                </p>
                            </div>
                        )}
                        slidesPerView="auto"
                        spaceBetween={20}
                    />
                </FadeUp>
            )}
        </div>
    );
}
