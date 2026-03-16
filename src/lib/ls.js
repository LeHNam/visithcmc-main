export default {
    get(key, defaultValue = null) {
        if (typeof window === "undefined") return null;

        return localStorage.getItem(key)
            ? localStorage.getItem(key)
            : defaultValue;
    },

    remove(key) {
        if (typeof window === "undefined") return;
        localStorage.removeItem(key);
    },

    set(key, val) {
        if (typeof window === "undefined") return;
        localStorage.setItem(key, val);
    },
};
