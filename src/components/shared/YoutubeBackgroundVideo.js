"use client";

import React, { useEffect, useRef, useState } from "react";
import YouTube from "react-youtube";

const dfFunction = () => null;

const styles = {
    container: "relative w-full h-full",
    videoContainer: "videoContainer",
    videoIframe: "videoIframe",
    videoInnerContainer: "videoInnerContainer",
    overlay: "overlay",
};

function YoutubeBackground({
    aspectRatio = "16:9",
    videoId,
    onPlay,
    onPause,
    onError,
    onStateChange,
    onPlaybackRateChange,
    onPlaybackQualityChange,
    onEnd = dfFunction,
    onReady = dfFunction,
    playerOptions,
    nocookie = false,
    overlay,
    className,
    style,
    children,
}) {
    const containerRef = useRef(null);
    const [dimensions, setDimensions] = useState({
        aspectRatio:
            parseFloat(aspectRatio.split(":")[0]) /
            parseFloat(aspectRatio.split(":")[1]),
        videoWidth: 0,
        videoHeight: 10,
        videoX: 0,
        videoY: 0,
    });

    const defaultPlayerVars = {
        autoplay: 1,
        controls: 0,
        rel: 0,
        showinfo: 0,
        mute: 1,
        modestbranding: 1,
        iv_load_policy: 3,
        playsinline: 1,
    };

    const updateDimensions = () => {
        const container = containerRef.current;

        if (!container) return;

        // eslint-disable-next-line no-shadow
        const { aspectRatio } = dimensions;
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;
        const containerAspectRatio = containerWidth / containerHeight;

        let videoHeight = containerHeight;
        let videoWidth = containerWidth;
        let videoX = 0;
        let videoY = 0;

        if (containerAspectRatio > aspectRatio) {
            videoHeight = containerWidth / aspectRatio;
            videoY = (videoHeight - containerHeight) / -2;
        } else {
            videoWidth = containerHeight * aspectRatio;
            videoX = (videoWidth - containerWidth) / -2;
        }

        setDimensions((prev) => ({
            ...prev,
            videoHeight,
            videoWidth,
            videoX,
            videoY,
        }));
    };

    useEffect(() => {
        updateDimensions();
        window.addEventListener("resize", updateDimensions);

        return () => {
            window.removeEventListener("resize", updateDimensions);
        };
    }, []);

    const handleOnEnd = (event) => {
        event.target.playVideo();
        onEnd(event);
    };

    const handleOnReady = (event) => {
        event.target.playVideo();
        onReady(event);
    };

    const videoOptions = {
        playerVars: {
            ...defaultPlayerVars,
            ...playerOptions,
        },
        host: nocookie
            ? "https://www.youtube-nocookie.com"
            : "https://www.youtube.com",
    };

    return (
        <div
            className={[styles.container, className].filter(Boolean).join(" ")}
            ref={containerRef}
            style={style}
        >
            <div>{children}</div>
            <div
                className={styles.videoContainer}
                style={{
                    width: `${dimensions.videoWidth}px`,
                    height: `${dimensions.videoHeight}px`,
                    top: `${dimensions.videoY}px`,
                    left: `${dimensions.videoX}px`,
                }}
            >
                {overlay && (
                    <div
                        className={styles.overlay}
                        style={{ backgroundColor: overlay }}
                    />
                )}
                <YouTube
                    className={styles.videoIframe}
                    containerClassName={styles.videoInnerContainer}
                    onEnd={handleOnEnd}
                    onError={onError}
                    onPause={onPause}
                    onPlay={onPlay}
                    onPlaybackQualityChange={onPlaybackQualityChange}
                    onPlaybackRateChange={onPlaybackRateChange}
                    onReady={handleOnReady}
                    onStateChange={onStateChange}
                    opts={videoOptions}
                    videoId={videoId}
                />
            </div>
        </div>
    );
}

export default YoutubeBackground;
