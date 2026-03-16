import Breadcrumb from "@/components/shared/Breadcrumb";
import GalleryPhotos from "@/components/shared/GalleryPhotos";
import { getList } from "@/service/http/common";
import { mediaUrl } from "@/utils/media";

const randomWidthHeight = [
    {
        width: 1000,
        height: 1000,
    },
    {
        width: 800,
        height: 600,
    },
    {
        width: 1200,
        height: 800,
    },
    {
        width: 600,
        height: 800,
    },
    {
        width: 800,
        height: 800,
    },
];

export default async function GalleryPage() {
    const items = await getList("sharing", {
        page: -1,
    });

    console.log("items", items);

    return (
        <section className="container px">
            <Breadcrumb
                items={[
                    {
                        label: "Trang chủ",
                    },
                    {
                        label: "Thư viện",
                    },
                ]}
            />
            {/* Gallery content will go here */}

            <GalleryPhotos
                photos={items.map((item) => ({
                    src: mediaUrl(item.image),
                    alt: item.name,
                    width: randomWidthHeight[
                        Math.floor(Math.random() * randomWidthHeight.length)
                    ].width,
                    height: randomWidthHeight[
                        Math.floor(Math.random() * randomWidthHeight.length)
                    ].height,
                }))}
            />
        </section>
    );
}
