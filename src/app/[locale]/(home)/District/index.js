"use client";

import { MapPinIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

import Districts from "@/app/[locale]/(home)/District/Districts";
import Dropdown from "@/components/shared/Dropdown";
import useSWR from "@/hooks/useLocaleSWR";
import { getAllDistricts } from "@/service/http/district";
import { replaceWithStrong } from "@/utils/common";

export default function HomeDistrict({ site }) {
    const { data: districts } = useSWR("all-districts", getAllDistricts);

    const [activeDistrict, setActiveDistrict] = useState("d-1");
    const [showFull, setShowFull] = useState(true);

    const handleSelectDistrict = (district, isClick) => {
        console.log("change", district);
        setActiveDistrict(district);
        if (isClick) {
            setShowFull(false);
        }
    };

    useEffect(() => {
        if (window.innerWidth < 1024) {
            handleSelectDistrict("d-1", true);
        }
    }, []);

    return (
        <section className="py-10 lg:py-24 bg-[#000D26] text-white h-full lg:h-[948px]">
            <div className="container">
                <div className="flex flex-col lg:flex-row gap-5 items-center justify-between">
                    <h2
                        className="text-4xl lg:text-6xl font-normal"
                        dangerouslySetInnerHTML={{
                            __html: replaceWithStrong(
                                "*Sống động* từng góc phố",
                            ),
                        }}
                    />

                    {districts && (
                        <Dropdown
                            activeId={activeDistrict}
                            className="rounded-3xl border border-white/20 px-5 py-3 w-[300px]"
                            items={Object.entries(districts).map(
                                ([key, district]) => ({
                                    name: district.name,
                                    id: key,
                                }),
                            )}
                            onClick={(item) =>
                                handleSelectDistrict(item.id, true)
                            }
                        >
                            <MapPinIcon className="w-6 h-6" />

                            <span>
                                {districts[activeDistrict]?.name ||
                                    "Chọn quận/huyện"}
                            </span>
                        </Dropdown>
                    )}
                </div>

                <Districts
                    activeDistrict={activeDistrict}
                    districts={districts}
                    handleSelectDistrict={handleSelectDistrict}
                    setShowFull={setShowFull}
                    showFull={showFull}
                />
            </div>
        </section>
    );
}
