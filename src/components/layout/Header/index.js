"use client";

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import { Slant as Hamburger } from "hamburger-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import MobileMenu from "@/components/layout/Header/MobileMenu";
import PageMenu from "@/components/layout/Header/PageMenu";
import HeaderSearch from "@/components/layout/Header/Search";
import SubHeader from "@/components/layout/Header/SubHeader";
import Image from "@/components/shared/Image";
import useIsMobile from "@/hooks/useIsMobile";

export default function Header({ settings }) {
    const [scrolled, setScrolled] = useState(false);
    const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);
    const [isOpenSearch, setIsOpenSearch] = useState(false);
    const pathname = usePathname();

    const isMobile = useIsMobile();

    const isUseLightHeader = useMemo(() => {
        if (isMobile) return true;

        if (pathname === "/" || pathname === "/en") {
            return false;
        }

        return !/^\/(see-you-do|events|uu-dai|thong-tin|tin-tuc)$/.test(
            pathname,
        );
    }, [pathname, isMobile]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    console.log("isUseLightHeader", isUseLightHeader);

    return (
        <div className={classNames("fixed left-0 w-full z-50 top-0")}>
            <SubHeader settings={settings} />
            <header
                className={classNames("z-50", {
                    "bg-white text-base-content shadow-sm top-0 py-4 lg:py-7 text-black/50":
                        scrolled || isUseLightHeader,
                    "top-[48px] text-white/50 py-9":
                        !scrolled && !isUseLightHeader,
                    "relative !top-0": isOpenMobileMenu,
                })}
            >
                <div className="container">
                    <div className="flex items-center lg:items-end justify-between px">
                        <div className="flex items-center gap-6">
                            <a
                                className="block xl:hidden"
                                onClick={() =>
                                    setIsOpenMobileMenu(!isOpenMobileMenu)
                                }
                                role="button"
                            >
                                <Hamburger
                                    color={
                                        scrolled || isUseLightHeader
                                            ? "#111"
                                            : "#fff"
                                    }
                                    size={20}
                                    toggled={isOpenMobileMenu}
                                />
                            </a>

                            <Link className="flex-shrink-0" href="/">
                                <Image
                                    alt="Logo"
                                    className="w-[98px] lg:w-[141px]"
                                    height={141}
                                    src={
                                        !scrolled && !isUseLightHeader
                                            ? settings.site_logo
                                            : settings.site_logo_dark
                                    }
                                    width={141}
                                />
                            </Link>
                        </div>

                        <PageMenu scrolled={scrolled || isUseLightHeader} />

                        {!isMobile ? (
                            <HeaderSearch
                                scrolled={scrolled || isUseLightHeader}
                            />
                        ) : (
                            <a
                                className="h-full flex items-center"
                                onClick={() => setIsOpenSearch(!isOpenSearch)}
                                role="button"
                            >
                                {isOpenSearch ? (
                                    <XMarkIcon
                                        aria-label="Close search"
                                        className="w-6 h-6 text-base-content"
                                    />
                                ) : (
                                    <MagnifyingGlassIcon
                                        aria-label="Open search"
                                        className="w-6 h-6 text-base-content"
                                    />
                                )}
                            </a>
                        )}
                    </div>
                </div>
            </header>

            {isOpenSearch && isMobile && (
                <div className="bg-white w-full pb-3 px-14">
                    <HeaderSearch className="w-full" scrolled />
                </div>
            )}

            {isOpenMobileMenu && (
                <MobileMenu onClose={() => setIsOpenMobileMenu(false)} />
            )}
        </div>
    );
}
