"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "@/locales/client";

export default function HeaderSearch({ scrolled, className }) {
    const t = useI18n();
    const [showSearch, setShowSearch] = useState(false);
    const inputRef = useRef(null);

    const pathname = usePathname();

    const params = useSearchParams();

    const { push } = useRouter();

    useEffect(() => {
        if (showSearch) {
            inputRef.current?.focus();
        }
    }, [showSearch]);

    const onSubmit = (e) => {
        e.preventDefault();
        const query = inputRef.current.value.trim();

        if (query) {
            const newParams = new URLSearchParams(params);

            newParams.set("q", query);
            push(`/search?${newParams.toString()}`);
        }
    };

    return (
        <form className={classNames("relative", className)} onSubmit={onSubmit}>
            <MagnifyingGlassIcon
                className={classNames(
                    "size-6 lg:text-[#909090] absolute z-10",
                    "right-3 -top-10",
                    {
                        "text-white": !scrolled,
                        "text-black": scrolled,
                        "top-2 left-3": true,
                    },
                )}
                onClick={() => setShowSearch(!showSearch)}
            />

            <input
                className={classNames(
                    "input input-md h-[40px] !pl-12 text-lg text-base-content input-bordered bg-gray-100 border-gray-100 backdrop-blur-lg rounded-full",
                    "w-full",
                )}
                defaultValue={
                    pathname.includes("search") ? params.get("q") : ""
                }
                key={pathname}
                onBlur={() => setShowSearch(false)}
                placeholder={`${t("Search")}...`}
                ref={inputRef}
                type="search"
            />
        </form>
    );
}
