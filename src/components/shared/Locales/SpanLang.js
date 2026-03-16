"use client";

import { useI18n } from "@/locales/client";
import { replaceBreaks } from "@/utils/common";

export default function SpanLang({ children, params, ...props }) {
    const t = useI18n();

    return typeof children === "string" ? (
        !params ? (
            <span
                {...props}
                dangerouslySetInnerHTML={{
                    __html: replaceBreaks(t(children, params)),
                }}
            />
        ) : (
            <span {...props}>{t(children, params)}</span>
        )
    ) : (
        children
    );
}
