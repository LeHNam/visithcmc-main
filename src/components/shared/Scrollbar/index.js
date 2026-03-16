"use client";
import PerfectScrollbar from "react-perfect-scrollbar";

import { useLoaded } from "@/hooks";

export default function Scrollbar(props) {
    const loaded = useLoaded();

    if (!loaded) return null;

    return <PerfectScrollbar {...props} />;
}
