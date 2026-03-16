import Breadcrumb from "@/components/shared/Breadcrumb";
import { getCurrentLocale } from "@/locales/server";
import { getList } from "@/service/http/common";
import { setCurrentLocale } from "@/service/pb";

import { makeFilter } from "./actions";
import SearchList from "./SearchList";

export default async function SearchPage({ searchParams }) {
    setCurrentLocale(await getCurrentLocale());
    const { q = "" } = await searchParams;

    return (
        <div className="container pb-20 px">
            <Breadcrumb
                items={[
                    {
                        label: "Trang chủ",
                    },
                    {
                        label: "Tìm kiếm",
                    },
                ]}
            />

            <SearchList q={q} />
        </div>
    );
}
