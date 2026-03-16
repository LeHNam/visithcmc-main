import { getList } from "@/service/http/common";

export const getPostBanners = async ({ parentId, categoryId }) => {
    const { items } = await getList("posts", {
        filter:
            !parentId && !categoryId
                ? "featured=true"
                : parentId
                  ? `categories.parent = "${parentId}"`
                  : `categories ~ "${categoryId}"`,
        page: 1,
        expand: "categories",
        sort: "-created",
        perPage: 10,
    });

    return items.map((post) => ({
        expand: { post },
        image: post.image,
        name: post.name,
    }));
};

export const getCategories = async ({ parentId, ...params }) => {
    console.log("parentId", parentId);
    let items = await getList("categories_tree", {
        filter: parentId ? `parent = "${parentId}" || id = "${parentId}"` : "",
        page: -1,
        sort: "order",
        ...params,
    });

    // Return and make the item with parentId the first item
    const parent = items.find((item) => item.id === parentId);

    items = items.filter((item) => item.id !== parentId);

    const data = [parent, ...items];

    console.log("categories", data);

    return data;
};
