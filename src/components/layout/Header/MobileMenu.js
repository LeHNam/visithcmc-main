"use client";

import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { useDidEffect } from "@/hooks";
import useSWR from "@/hooks/useLocaleSWR";
import { useCurrentLocale } from "@/locales/client";
import { getMenus } from "@/service/http/common";

export default function MobileMenu({ onClose }) {
    const locale = useCurrentLocale();
    const { data: menu } = useSWR(["page-menu-mobile", locale], async () => {
        return getMenus(locale);
    });
    const path = usePathname();

    useEffect(() => {
        const body = document.querySelector("body");

        body.classList.add("overflow-hidden");

        return () => {
            body.classList.remove("overflow-hidden");
        };
    }, []);

    useDidEffect(() => {
        onClose();
    }, [path]);

    return (
        <>
            <div className="bg-black/30 backdrop-blur-lg mx-5 p-6 rounded-2xl text-white/50 z-50 relative mt-5">
                <ul className="uppercase space-y-5">
                    {menu?.map((item) => (
                        <li key={item.id}>
                            <Link
                                className={classNames({
                                    "text-white": path === item.link,
                                })}
                                href={item.link}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div
                className="fixed top-0 left-0 w-full h-dvh bg-black/60 z-0 backdrop-blur-lg"
                onClick={onClose}
            />
        </>
    );
}
