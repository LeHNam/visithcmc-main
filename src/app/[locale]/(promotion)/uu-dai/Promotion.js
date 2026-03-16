"use client";

import { useState } from "react";

import PromotionCategory from "@/app/[locale]/(promotion)/uu-dai/PromotionCategory";
import InlineIcon from "@/components/shared/InlineIcon";
import SpanLang from "@/components/shared/Locales/SpanLang";
import Select from "@/components/shared/Select";
import Tabs from "@/components/shared/Tabs";

export default function Promotion({ categories }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [area, setArea] = useState("all");
    const [price, setPrice] = useState("all");

    return (
        <div className="text-center space-y-5">
            <Tabs
                className="z-10 relative lg:inline-flex"
                data-cue="fadeInUp"
                data-group="h3"
                items={[
                    {
                        name: "Tất cả",
                        icon: "",
                    },
                    ...categories.map((category) => ({
                        name: category.name,
                        icon: category.icon,
                    })),
                ]}
                onClick={setActiveIndex}
            >
                <div className="lg:border-l pl-5 flex flex-col lg:flex-row gap-2 items-start lg:items-center mt-5 lg:mt-0">
                    <p className="text-sm text-black">
                        <SpanLang>Bộ lọc</SpanLang>
                    </p>

                    <div className="flex gap-2">
                        <Select onChange={setArea} />
                        <Select
                            label="Giá"
                            onChange={setPrice}
                            options={["Từ thấp đến cao", "Từ cao đến thấp"]}
                        />
                    </div>
                </div>
            </Tabs>

            {(activeIndex === 0
                ? categories
                : [categories[activeIndex - 1]]
            ).map((category) => (
                <PromotionCategory
                    area={area}
                    category={category}
                    key={category.id}
                    price={price}
                />
            ))}
        </div>
    );
}
