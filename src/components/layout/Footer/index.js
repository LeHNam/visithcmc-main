"use client";

import Link from "next/link";

import FooterSocials from "@/components/layout/Footer/Socials";
import Image from "@/components/shared/Image";
import SpanLang from "@/components/shared/Locales/SpanLang";
import useSWR from "@/hooks/useLocaleSWR";
import { useI18n } from "@/locales/client";
import { getFooterMenus } from "@/service/http/common";

export default function Footer({ settings, locale, footer }) {
    const { data: menuItems } = useSWR("footer-menu", async () => {
        return getFooterMenus(locale);
    });

    const t = useI18n();

    const backToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="bg-[#f2f2f2] pt-12 pb-10 relative w-full px">
            <Image
                alt="Footer Shape"
                className="absolute right-0 top-5 pointer-events-none z-0"
                height={500}
                src="/assets/imgs/footer-shape.svg"
                width={500}
            />

            <a
                className="absolute -top-5 right-5 z-50 btn btn-red rounded-full !w-[48px] !h-[48px] !p-0"
                onClick={backToTop}
                role="button"
            >
                <svg
                    fill="none"
                    height="25"
                    viewBox="0 0 24 25"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M11.998 6.57227L11.998 19.5723"
                        stroke="white"
                        strokeLinecap="square"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M6.998 10.5732L11.999 5.57224L17 10.5732"
                        stroke="white"
                        strokeLinecap="square"
                        strokeWidth="1.5"
                    />
                </svg>
            </a>

            <div className="container">
                <Link className="mb-5 block" href="/">
                    <Image
                        alt="Logo"
                        height={156}
                        src={settings.site_logo_dark}
                        width={156}
                    />
                </Link>
                <div className="flex flex-col lg:flex-row pb-16 gap-5">
                    <div className="w-full lg:w-3/6">
                        <FooterSocials settings={settings} />

                        <div
                            className="w-full mt-5"
                            dangerouslySetInnerHTML={{
                                __html: footer?.information,
                            }}
                        />
                    </div>
                    <div className="w-full lg:w-1/6 flex flex-col lg:flex-row gap-10">
                        <ul className="gap-6 flex flex-col flex-wrap max-h-[300px]">
                            {menuItems?.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        className="font-light"
                                        href={item.link}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="w-full lg:w-2/6 space-y-6 sm:hidden xl:block pl-0 lg:pl-10">
                        <p className="font-bold text-lg">
                            {footer.subscribe_title}
                        </p>
                        <p className="font-light">{footer.subscribe_dest}</p>

                        <form className="flex gap-2 flex-col lg:flex-row items-center">
                            <input
                                className="input input-bordered rounded-full w-full"
                                placeholder={t("Nhập email của bạn")}
                                type="email"
                            />

                            <button
                                className="btn btn-red w-full lg:w-auto"
                                type="submit"
                            >
                                <SpanLang>Subscribe</SpanLang>

                                <svg
                                    fill="none"
                                    height="17"
                                    viewBox="0 0 16 17"
                                    width="16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M11.3334 5.23877L4.66675 11.9054"
                                        stroke="white"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                    />
                                    <path
                                        d="M5.33325 5.23877H11.3333V11.2388"
                                        stroke="white"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                    />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>

                {/*    Copyright*/}

                <div className="flex flex-col lg:flex-row items-start lg:items-center text-left justify-between font-light text-gray-500 text-sm lg:text-sm">
                    <p
                        dangerouslySetInnerHTML={{
                            __html: footer.copyright_left,
                        }}
                    />

                    <p
                        dangerouslySetInnerHTML={{
                            __html: footer.copyright_right,
                        }}
                    />
                </div>
            </div>
        </footer>
    );
}
