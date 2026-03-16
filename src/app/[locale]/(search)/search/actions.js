import { getList } from "@/service/http/common";

export async function makeFilter(q) {
    // Split by space and remove empty strings
    const terms = q
        .split(" ")
        .map((term) => term.trim())
        .filter((term) => term.length > 0);

    // Create filter parts
    const filterParts = terms.map(
        (term) =>
            `(name ~ "${term}" || slug ~ "${term}" || description ~ "${term}" || content ~ "${term}")`,
    );

    // Join with AND operator
    return filterParts.join(" && ");
}

export async function getMorePosts(q, page = 1) {
    const posts = await getList("posts", {
        filter: await makeFilter(q),
        expand: "categories",
        perPage: 12,
        page,
    });

    return posts;
}
