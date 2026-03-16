import Link from "next/link";

import LanguageSwitcher from "@/components/layout/Header/LanguageSwitcher";
import Socials from "@/components/layout/Header/Socials";
import useLocaleSWR from "@/hooks/useLocaleSWR";
import { getList } from "@/service/http/common";

export default function SubHeader({ settings }) {
    const { data } = useLocaleSWR("top-menu", async () => {
        return getList("top_menu_tree", {
            page: -1,
            expand: "page",
        });
    });

    return (
        <div className="h-[48px] bg-[#000D26]">
            <div className="container flex justify-center lg:justify-between h-full">
                <div className="hidden lg:flex items-center gap-5 text-white/80 text-sm">
                    {data?.map((item) => (
                        <Link
                            className="hover:text-white"
                            href={
                                item.expand?.page?.slug
                                    ? `/${item.expand.page.slug}`
                                    : item.url
                            }
                            key={item.id}
                            passHref
                            scroll={false}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center justify-between lg:justify-end flex-1 gap-3 px-5 lg:px-0">
                    <Socials settings={settings} />

                    <span className="text-white/50 hidden lg:block">|</span>

                    <LanguageSwitcher />
                </div>
            </div>
        </div>
    );
}
