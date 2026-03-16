"use client";

import classNames from "classnames";
import { motion, useAnimationFrame } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";

import Image from "@/components/shared/Image";

export default function BrandScroller({ items, className }) {
    const x = useRef(0);
    const containerRef = useRef(null);
    const contentRef = useRef(null);
    const [width, setWidth] = useState(0);
    const speed = 0.5;

    useLayoutEffect(() => {
        if (contentRef.current) {
            setWidth(contentRef.current.offsetWidth / 2);
        }
    }, []);

    useAnimationFrame(() => {
        if (contentRef.current) {
            x.current -= speed;
            if (Math.abs(x.current) >= width) {
                x.current = 0;
            }
            contentRef.current.style.transform = `translateX(${x.current}px)`;
        }
    });

    return (
        <div className="w-full overflow-hidden mt-10 py-6" ref={containerRef}>
            <motion.div
                className="flex gap-12 will-change-transform"
                ref={contentRef}
            >
                {Array(20)
                    .fill(0)
                    .map((_, i) => (
                        <div
                            className="flex shrink-0 justify-around gap-12 animate-marquee flex-row"
                            key={i}
                        >
                            {items.map((item) => (
                                <div
                                    className="flex items-center justify-center p-5 bg-white"
                                    key={item.id}
                                >
                                    <Image
                                        alt={item.name}
                                        className="w-full"
                                        height={100}
                                        src={item.image}
                                        width={100}
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
            </motion.div>
        </div>
    );
}
