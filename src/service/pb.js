import PocketBase from "pocketbase";

export let currentLocale = "vi";

export function setCurrentLocale(token) {
    currentLocale = token;
}

export function getCurrentLocale() {
    return currentLocale;
}

const pb = new PocketBase(process.env.PB_BACKEND_URL);

pb.beforeSend = (url, options) => {
    if (typeof window === "undefined") {
        options.cache = "no-cache";
    }

    if (typeof window !== "undefined") {
        // Check current locale by window.location.href
        const isEnglish = window.location.href.includes("/en/");

        setCurrentLocale(isEnglish ? "en" : "vi");
    }

    options.headers["X-Locale"] = options.query?.locale ?? currentLocale;

    return {
        url,
        options,
    };
};

pb.autoCancellation(false);

if (typeof window !== "undefined") {
    window.pb = pb;
}

export default pb;
