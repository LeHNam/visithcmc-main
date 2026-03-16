// On click outside
export const onClickOutside = (ref, callback) => {
    const handleClick = (e) => {
        if (ref.current && !ref.current.contains(e.target)) {
            callback();
        }
    };

    document.addEventListener("mousedown", handleClick);

    return () => {
        document.removeEventListener("mousedown", handleClick);
    };
};

export const toArray = (value) => {
    if (Array.isArray(value)) {
        return value;
    }

    return [value];
};

// Replace break lines with "<br />"
export const replaceBreaks = (str) => {
    return str.replace(/(?:\r\n|\r|\n)/g, "<br />");
};

// Replace *{key}* with value
export const replaceString = (str, key, value) => {
    return str.replace(new RegExp(`\\*${key}\\*`, "g"), value);
};

// Append zero to number if < 10
export const appendZero = (number) => {
    return number < 10 ? `0${number}` : number;
};

// Get date
export const getDate = (date) => {
    return appendZero(new Date(date).getDate());
};

// Get Month
export const getMonth = (date) => {
    return appendZero(new Date(date).getMonth() + 1);
};

// Replace *string* to <strong>string</strong>
export const replaceWithStrong = (string, className = "text-primary") => {
    return replaceBreaks(string).replace(
        /\*(.*?)\*/g,
        `<strong class="${className}">$1</strong>`,
    );
};

// Replace hashtag with <span class="text-hash">hashtag</span>
export const replaceWithHash = (string) => {
    return string.replace(/#(\w+)/g, `<span class="${"text-hash"}">#$1</span>`);
};

export const sleep = (ms) => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
};

export const isMobile = () => {
    // Check user agent
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
    );
};

// Money format
export const formatMoney = (money) => {
    return money.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

// Format start - end
export const formatStartEnd = (start, end) => {
    // To d/m - d/m/y, append zero if < 10
    return `${appendZero(new Date(start).getDate())}/${appendZero(
        new Date(start).getMonth() + 1,
    )} - ${appendZero(new Date(end).getDate())}/${appendZero(
        new Date(end).getMonth() + 1,
    )}/${new Date(end).getFullYear()}`;
};

// Replace for old content
export const replaceOldContent = (content) => {
    // Find src="/uploads... replace with src="https://old.visithcmc.vn/uploads...
    return content.replace(
        /src="\/uploads/g,
        // eslint-disable-next-line quotes
        'src="https://old.visithcmc.vn/uploads',
    );
};

// Get darker color from hex
export const getDarkerColor = (hex, percent) => {
    const num = parseInt(hex.slice(1), 16);
    const amt = Math.round(2.55 * percent);
    // eslint-disable-next-line no-bitwise
    const R = (num >> 16) + amt;
    // eslint-disable-next-line no-bitwise
    const G = ((num >> 8) & 0x00ff) + amt;
    // eslint-disable-next-line no-bitwise
    const B = (num & 0x0000ff) + amt;

    return `#${(0x1000000 + (R < 255 ? (R < 1 ? 0 : R > 255 ? 255 : R) : 255) * 0x10000 + (G < 255 ? (G < 1 ? 0 : G > 255 ? 255 : G) : 255) * 0x100 + (B < 255 ? (B < 1 ? 0 : B > 255 ? 255 : B) : 255)).toString(16).slice(1)}`;
};

// Convert uppercase to capitalize
export const capitalize = (str) => {
    // If all characters are uppercase, convert to capitalize
    if (str === str.toUpperCase()) {
        return str
            .toLowerCase()
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    }

    // If not, return as is
    return str;
};

export const getDateInMonth = (
    month,
    isLast = false,
    year = new Date().getFullYear(),
) => {
    /*
     * Return example: "2023-10-01"
     * if isLast is true, return the last day of the month
     * else return the first day of the month
     */

    const date = isLast
        ? new Date(year, month, 0)
        : new Date(year, month - 1, 1);
    const monthStr = String(date.getMonth() + 1).padStart(2, "0");
    const dayStr = String(date.getDate()).padStart(2, "0");

    return `${year}-${monthStr}-${dayStr}`;
};
