// Create / delete / update / get / get all cookies
export default {
    // Create a cookie
    set: (name, value, days) => {
        let expires = "";

        if (days) {
            const date = new Date();

            date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
            expires = `; expires=${date.toUTCString()}`;
        }

        document.cookie = `${name}=${value || ""}${expires}; path=/`;
    },
    delete: (name) => {
        document.cookie = `${name}=; Max-Age=-99999999;`;
    },
    // Get a cookie
    get: (name) => {
        const nameEQ = `${name}=`;
        const ca = document.cookie.split(";");

        for (let i = 0; i < ca.length; i += 1) {
            let c = ca[i];

            while (c.charAt(0) === " ") {
                c = c.substring(1, c.length);
            }

            if (c.indexOf(nameEQ) === 0) {
                return c.substring(nameEQ.length, c.length);
            }
        }

        return null;
    },
    // Get all cookies
    getAll: () => {
        const cookies = {};

        if (document.cookie && document.cookie !== "") {
            const split = document.cookie.split(";");

            for (let i = 0; i < split.length; i += 1) {
                const currentCookie = split[i].split("=");

                currentCookie[0] = currentCookie[0].replace(/^ /, "");
                cookies[currentCookie[0]] = decodeURIComponent(
                    currentCookie[1],
                );
            }
        }

        return cookies;
    },
};
