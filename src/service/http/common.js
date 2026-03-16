import pb from "@/service/pb";

export const getSettings = async () => {
    const res = await pb.collection("settings").getFullList();

    return res.reduce((acc, item) => {
        acc[item.key] = item.value;

        return acc;
    }, {});
};

export const getSingleSite = async (page, params = {}) => {
    return pb.collection(page).getFirstListItem("", params);
};

export const getList = async (
    collection,
    { page = 1, perPage = 10, filter = "", sort = "-created", ...params },
) => {
    const res = await (page !== -1
        ? pb.collection(collection).getList(page, perPage, {
              filter,
              sort,
              ...params,
          })
        : pb.collection(collection).getFullList({
              filter,
              sort,
              ...params,
          }));

    return res;
};

export const getSingle = async (collection, slug, params = {}) => {
    try {
        const res = await pb.collection(collection).getOne(slug, {
            uidField: "slug",
            ...params,
        });

        return res;
    } catch {
        return null;
    }
};

export const getSingleById = async (collection, id, params = {}) => {
    try {
        const res = await pb.collection(collection).getOne(id, {
            ...params,
        });

        return res;
    } catch {
        return null;
    }
};

export const create = async (collection, data) => {
    return pb.collection(collection).create(data);
};

export const getMenus = async (locale) => {
    const res = await pb.collection("menu_tree").getFullList({
        sort: "order",
        expand: "",
        query: {
            locale,
        },
    });

    const findChild = (items, parent) => {
        return items.filter((item) => item.parent === parent);
    };

    const reduceByParent = (items, parent) => {
        const children = findChild(items, parent);

        return children.map((child) => ({
            ...child,
            items: reduceByParent(items, child.id),
        }));
    };

    return reduceByParent(res, "");
};

export const getFooterMenus = async (lang = "vi") => {
    return pb.collection("footer_menu_tree").getFullList({
        sort: "order",
        query: {
            locale: lang,
        },
    });
};

export const getArticle = async (slug) => {
    const res = await pb.send(`/api/find-article/${slug}`, {
        method: "GET",
    });

    return res.result;
};

export const getTranslates = async (lang = "vi") => {
    const items = await getList("translations", {
        page: -1,
        filter: `language = "${lang}"`,
    });

    const translates =
        items?.reduce((acc, item) => {
            acc[item.keyword] = item.value;

            return acc;
        }, {}) ?? {};

    console.log("translates", translates);

    return translates;
};

export const getFooter = async (locale = "vi") => {
    return pb.collection("footer").getFirstListItem("", {
        locale,
    });
};
