import { Portal } from "@headlessui/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import Dropdown from "@/components/shared/Dropdown";
import Loading from "@/components/shared/Loading";
import { useChangeLocale, useCurrentLocale } from "@/locales/client";

const locales = [
    {
        id: "en",
        name: "English",
        short: "ENG",
        icon: "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.0/svg/1f1ec-1f1e7.svg",
    },
    {
        id: "vi",
        name: "Tiếng Việt",
        short: "VIE",
        icon: "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.0/svg/1f1fb-1f1f3.svg",
    },
];

export default function LanguageSwitcher() {
    const setLocale = useChangeLocale();
    const currentLocale = useCurrentLocale();

    const [isLoading, setIsLoading] = useState(false);
    const pathname = usePathname();

    const localeActive = useMemo(() => {
        const locale = locales.find((i) => i.id === currentLocale);

        return locale ? locale : locales[0];
    }, [currentLocale]);

    useEffect(() => {
        setIsLoading(false);
    }, [pathname]);

    return (
        <>
            <Dropdown
                className="text-white"
                items={locales.map((locale) => ({
                    name: (
                        <>
                            <Image
                                alt={locale.name}
                                height={20}
                                src={locale.icon}
                                unoptimized
                                width={20}
                            />

                            <span>{locale.name}</span>
                        </>
                    ),
                    isActive: locale.id === currentLocale,
                    id: locale.id,
                }))}
                label={currentLocale}
                onClick={(item) => {
                    if (item.id === currentLocale) {
                        return;
                    }

                    setIsLoading(true);

                    setLocale(item.id);
                }}
            >
                <Image
                    alt={localeActive.name}
                    height={20}
                    src={localeActive.icon}
                    unoptimized
                    width={20}
                />

                <span className="text-white text-sm font-semibold">
                    {localeActive.short}
                </span>
            </Dropdown>

            <Portal>
                {isLoading && (
                    <div className="fixed top-0 left-0 w-full h-dvh bg-white/40 z-50 backdrop-blur-lg">
                        <Loading />
                    </div>
                )}
            </Portal>
        </>
    );
}
