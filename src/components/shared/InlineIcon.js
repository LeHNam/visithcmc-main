"use client";

import { useEffect, useState } from "react";

import Image from "@/components/shared/Image";
import { mediaUrl } from "@/utils/media";

export default function InlineIcon({ icon, className = "" }) {
    const [html, setHtml] = useState("");
    const [isNotSvg, setIsNotSvg] = useState(false);

    useEffect(() => {
        // If icon has no ext is svg return null
        if (!icon || !icon.endsWith?.(".svg")) {
            setIsNotSvg(true);

            return;
        }

        // Fetch the SVG file
        fetch(mediaUrl(icon))
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }

                return response.text();
            })
            .then((data) => {
                setHtml(data);
            })
            .catch((error) => {
                console.error("Error fetching the SVG:", error);
            });
    }, []);

    return !isNotSvg ? (
        <span
            className={`inline-svg inline-block ${className}`}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    ) : (
        <Image
            alt="icon"
            className={className}
            height={25}
            src={icon}
            width={25}
        />
    );
}
