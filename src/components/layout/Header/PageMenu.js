"use client";

import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";

import useSWR from "@/hooks/useLocaleSWR";
import { getMenus } from "@/service/http/common";

const isMenuActive = (pathname, link) => {
    if (!pathname) return false;

    // If pathname === link
    if (pathname === link) return true;

    // If pathname slice last path (/path)
    const pathnameParts = pathname.split("/");

    // Remove last part
    const lastPart = pathnameParts.pop();

    return pathnameParts.join("/") === link;
};

export default function PageMenu({ scrolled }) {
    const pathname = usePathname();
    const { data: menu } = useSWR("page-menu", (name) => {
        return getMenus(name.split(".")[0]);
    });

    return (
        <ul className="hidden xl:flex gap-8 uppercase text-[15px]">
            {menu?.map((item) => (
                <li key={item.id}>
                    <Link
                        className={classNames({
                            [scrolled ? "text-black" : "text-white"]:
                                isMenuActive(pathname, item.link),
                        })}
                        href={item.link}
                    >
                        {item.name}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
