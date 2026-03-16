"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const waitForCue = (cb) => {
    if (window?.scrollCue?.init) {
        cb();
    } else {
        setTimeout(() => {
            waitForCue(cb);
        }, 100);
    }
};

export default function PageTransition() {
    const pathname = usePathname();

    useEffect(() => {
        waitForCue(() => {
            setTimeout(() => {
                window?.scrollCue?.init({
                    duration: 650,
                    pageChangeReset: true,
                });

                setTimeout(() => {
                    window?.scrollCue?.update();
                }, 100);

                window.updateCue = () => {
                    waitForCue(() => {
                        window?.scrollCue?.update();
                    });
                };
            }, 1);
        });
    }, []);

    useEffect(() => {
        if (pathname && typeof window !== "undefined") {
            window.updateCue?.();
        }
    }, [pathname]);

    return <div />;
}
