"use client";
import Image from "@/components/shared/Image";
import SpanLang from "@/components/shared/Locales/SpanLang";
import MySlider from "@/components/shared/MySlider";
import useIsMobile from "@/hooks/useIsMobile";
import { replaceBreaks } from "@/utils/common";

export default function InfoPublications({ site }) {
    const { publication_title, publications } = site;

    const isMobile = useIsMobile();

    return (
        <section className="py-10 lg:py-24 container">
            <h2
                className="text-center text-3xl lg:text-6xl font-normal mb-20"
                dangerouslySetInnerHTML={{
                    __html: replaceBreaks(publication_title),
                }}
            />

            <div className="lg:bg-[#000D26] p-4 lg:p-8 rounded-xl">
                <MySlider
                    className="-mt-20"
                    itemClass={
                        isMobile ? "!w-[328px] !h-[476px] !max-w-[90%]" : ""
                    }
                    items={publications}
                    pagination={false}
                    renderItem={(item, index) => (
                        <a
                            className="flex-1 text-center"
                            href={
                                item.link ||
                                "https://fliphtml5.com/bookcase/hleif/"
                            }
                            key={index}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image
                                alt={item.title}
                                className="w-full h-[476px] object-top object-cover rounded-lg lg:rounded-md"
                                height={500}
                                src={item.image}
                                width={500}
                            />
                            <h3 className="text-white font-light text-xl mt-5 line-clamp-1">
                                {item.name}
                            </h3>
                        </a>
                    )}
                    slidesPerView={isMobile ? "auto" : 4}
                    spaceBetween={20}
                />

                <div className="text-center">
                    <a
                        className="mt-6 mx-auto btn btn-outline !border-red-500 rounded-full btn-white group px-6"
                        href="https://fliphtml5.com/bookcase/hleif/"
                        rel="noreferrer"
                        role="button"
                        target="_blank"
                    >
                        <SpanLang className="font-semibold text-lg group-hover:text-black text-red-500">
                            Xem thêm
                        </SpanLang>
                    </a>
                </div>
            </div>
        </section>
    );
}
