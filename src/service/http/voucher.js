import { getList } from "@/service/http/common";
import { formatStartEnd } from "@/utils/common";

export const getAllVouchers = async ({
    page = 1,
    perPage = 10,
    filter = "",
}) => {
    return getList("vouchers", {
        page,
        perPage,
        filter,
        expand: "categories",
    });
};

export const getVoucherCategories = async () => {
    return getList("voucher_categories_tree", {
        page: -1,
        sort: "order",
    });
};

export const getVoucherBanners = async () => {
    const { items } = await getList("vouchers", {
        page: 1,
        expand: "category",
        sort: "-created",
        perPage: 5,
    });

    return items.map((post) => ({
        expand: { post },
        image: post.image,
        name: post.name,
        label: (
            <span className="flex items-center gap-1">
                <svg
                    fill="none"
                    height="24"
                    viewBox="0 0 24 24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M8 2v3M16 2v3M3.5 9.09h17M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z"
                        stroke="#FF8A65"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeMiterlimit="10"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M15.695 13.7h.009M15.695 16.7h.009M11.995 13.7h.01M11.995 16.7h.01M8.294 13.7h.01M8.294 16.7h.01"
                        stroke="#FF8A65"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                    />
                </svg>
                {formatStartEnd(post.start_date, post.end_date)}
            </span>
        ),
    }));
};
