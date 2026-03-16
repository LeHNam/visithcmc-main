import classNames from "classnames";
import Link from "next/link";

import Image from "@/components/shared/Image";
import SpanLang from "@/components/shared/Locales/SpanLang";
import { capitalize, getDate, getMonth } from "@/utils/common";

export default function EventCard({ item, ...props }) {
    return (
        <div
            className="bg-gray-100 text-left rounded-2xl p-0 relative"
            {...props}
        >
            <div className="h-[308px] relative">
                <Image
                    alt={item.name}
                    className="w-full h-full object-cover rounded-2xl"
                    fill
                    src={item.image}
                />
            </div>

            <div
                className={classNames(
                    "absolute bottom-0 left-0 right-0 p-5 text-white bg-gradient-to-t from-black to-transparent",
                    "min-h-[100px] rounded-b-2xl",
                    "flex flex-col justify-end",
                )}
            >
                <Link className="flex gap-3" href={`/events/${item.slug}`}>
                    <div className="flex-none">
                        <p className="text-xs uppercase">
                            <SpanLang>Ngày</SpanLang>
                        </p>
                        <p className="text-2xl font-light">
                            {getDate(item.start_time)}-
                            {getMonth(item.start_time)}
                        </p>
                    </div>

                    <p className="w-[1px] border border-white/30" />

                    <h3 className="">{capitalize(item.name)}</h3>
                </Link>
            </div>
        </div>
    );
}
