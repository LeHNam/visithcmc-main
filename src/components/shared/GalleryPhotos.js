"use client";
import { useState } from "react";
import { RowsPhotoAlbum } from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";
// Import optional lightbox plugins
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export default function GalleryPhotos({ photos }) {
    const [activeIndex, setActiveIndex] = useState(-1);

    console.log("photos", photos);

    return (
        <div className="mt-10 pb-24">
            <RowsPhotoAlbum
                defaultContainerWidth={1200}
                onClick={({ index }) => setActiveIndex(index)}
                photos={photos}
                targetRowHeight={350}
            />

            <Lightbox
                close={() => setActiveIndex(-1)}
                index={activeIndex}
                open={activeIndex >= 0}
                plugins={[Fullscreen, Slideshow, Thumbnails, Zoom]}
                slides={photos}
            />
        </div>
    );
}
