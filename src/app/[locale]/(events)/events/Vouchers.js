"use client";

import Voucher from "@/components/shared/Cards/Voucher";
import SpanLang from "@/components/shared/Locales/SpanLang";
import useAnimated from "@/hooks/useAnimated";
import useSWR from "@/hooks/useLocaleSWR";
import { getAllVouchers } from "@/service/http/voucher";

export default function EventVouchers() {
    const { data } = useSWR("event-vouchers", async () => {
        return getAllVouchers({
            page: 1,
            perPage: 10,
        });
    });

    useAnimated([data]);

    return (
        <section className="container px py-12 space-y-10">
            <h2 className="text-4xl font-normal text-center">
                <SpanLang>Các ưu đãi liên quan</SpanLang>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {data?.items?.map((voucher) => (
                    <Voucher key={voucher.id} voucher={voucher} />
                ))}
            </div>
        </section>
    );
}
