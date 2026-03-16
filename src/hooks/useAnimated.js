import { useEffect } from "react";

export default function useAnimated(dependency = []) {
    useEffect(() => {
        window.updateCue?.();
    }, dependency);
}
