"use client";

import { useEffect, useState } from "react";

export default function useMobile() {
    const [isMobile, setIsMobile] = useState(
        typeof window === "undefined"
            ? false
            : window.matchMedia("(max-width: 1024px)").matches,
    );

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.matchMedia("(max-width: 1024px)").matches);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => {
            window.removeEventListener("resize", checkMobile);
        };
    }, []);

    return isMobile;
}
