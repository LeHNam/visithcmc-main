"use client";
import NextImage from "next/image";
import { useEffect, useMemo, useState } from "react";

import { mediaUrl } from "@/utils/media";

const FALLBACK_SRC =
    "https://n.visithcmc.vn/api/original/media/banner/image_mm5Htrj19h.webp";

export default function Image({
    src,
    record,
    className,
    alt = "image",
    onError,
    ...props
}) {
    const computedSrc = useMemo(() => mediaUrl(src, record), [src, record]);
    const [imgSrc, setImgSrc] = useState(computedSrc);

    useEffect(() => {
        setImgSrc(computedSrc);
    }, [computedSrc]);

    if (!src) {
        return null;
    }

    return (
        <NextImage
            alt={alt}
            className={className}
            onError={(e) => {
                if (imgSrc !== FALLBACK_SRC) {
                    setImgSrc(FALLBACK_SRC);
                }
                if (onError) {
                    onError(e);
                }
            }}
            onErrorCapture={(e) => {
                if (imgSrc !== FALLBACK_SRC) {
                    setImgSrc(FALLBACK_SRC);
                }
            }}
            src={imgSrc}
            {...props}
        />
    );
}
