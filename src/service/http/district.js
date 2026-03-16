import { getList } from "@/service/http/common";

export const getAllDistricts = async () => {
    const items = await getList("districts_tree", {
        page: -1,
        sort: "order",
    });

    return items.reduce((acc, item) => {
        acc[item.uid] = item;

        return acc;
    }, {});
};
