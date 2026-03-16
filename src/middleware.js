import { createI18nMiddleware } from "next-international/middleware";

const i18nMiddleware = createI18nMiddleware({
    locales: ["vi", "en"],
    defaultLocale: "vi",
    urlMappingStrategy: "rewriteDefault",
});

export function middleware(request) {
    return i18nMiddleware(request);
}

export const config = {
    matcher: ["/((?!api|static|.*\\..*|_next|favicon.ico|robots.txt).*)"],
};
