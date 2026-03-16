const plugin = require("tailwindcss/plugin");

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.html", "./src/**/*.js", "./src/**/*.jsx"],
    theme: {
        extend: {
            keyframes: {
                marquee: {
                    "0%": {
                        transform: "translateX(0%)",
                    },
                    "100%": {
                        transform: "translateX(calc(-100% - var(--gap)))",
                    },
                },
            },
            animation: {
                marquee: "marquee var(--duration) linear infinite",
            },
        },
    },
    daisyui: {
        themes: [
            {
                emerald: {
                    ...require("daisyui/src/theming/themes")[
                        "[data-theme=emerald]"
                    ],
                    "--rounded-btn": "0.3rem",
                    secondary: "#F4C11B",
                    primary: "#FF243E",
                    "base-content": "#111111",
                    natural: "#4B2E08",
                },
            },
        ],
    },
    plugins: [
        require("daisyui"),
        plugin(({ addComponents, theme }) => {
            const screens = theme("screens", {});

            addComponents([
                {
                    ".container": { width: "100%", margin: "0 auto" },
                },
                {
                    [`@media (min-width: ${screens.sm})`]: {
                        ".container": {
                            "max-width": "640px",
                        },
                    },
                },
                {
                    [`@media (min-width: ${screens.md})`]: {
                        ".container": {
                            "max-width": "768px",
                        },
                    },
                },
                {
                    [`@media (min-width: ${screens.lg})`]: {
                        ".container": {
                            "max-width": "1024px",
                        },
                    },
                },
                {
                    [`@media (min-width: ${screens.xl})`]: {
                        ".container": {
                            "max-width": "1280px",
                        },
                    },
                },
                {
                    [`@media (min-width: ${screens["2xl"]})`]: {
                        ".container": {
                            "max-width": "1280px",
                        },
                    },
                },
            ]);
        }),
    ],
};
