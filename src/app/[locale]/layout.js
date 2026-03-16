import Script from "next/script";

import BaseLayout from "@/components/layout/BaseLayout";
import { globalFont } from "@/lib/fonts";
import { getCurrentLocale } from "@/locales/server";
import { getFooter, getSettings } from "@/service/http/common";
import { setCurrentLocale } from "@/service/pb";
import { mediaUrl } from "@/utils/media";

import GoogleAnalytics from "./google-analytics";

const DOMAIN = "visithcmc.vn";
const NAME = "visithcmc";

const metadata = {
    title: {
        default: `${NAME} | ${DOMAIN}`,
        template: `%s | ${DOMAIN}`,
    },
    description: "",
    openGraph: {
        type: "website",
        locale: "vi_VN",
        url: `https://${DOMAIN}`,
        title: `${NAME} | ${DOMAIN}`,
        images: [""],
        authors: ["Tran Vinh Hung"],
    },
};

export const generateMetadata = async () => {
    const settings = await getSettings();
    const { title, description } = metadata;

    return {
        title: {
            default: settings.site_title
                ? title.template.replace("%s", settings.site_title)
                : title.default,
            template: title.template,
        },
        description: settings.site_description || description,
        openGraph: {
            ...metadata.openGraph,
            title: title.template.replace("%s", settings.site_title),
            images: [
                settings.site_cover
                    ? mediaUrl(settings.site_cover)
                    : metadata.openGraph.images[0],
            ],
        },
        metadataBase: new URL(`https://${DOMAIN}`),
        icons: {
            icon: {
                url: mediaUrl(settings.site_favicon),
                type: "image/webp",
            },
            shortcut: {
                url: mediaUrl(settings.site_favicon),
                type: "image/webp",
            },
        },
    };
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children, params }) {
    const { locale } = await params;
    const [settings, footer] = await Promise.all([
        getSettings(),
        getFooter(locale),
    ]);

    setCurrentLocale(locale);

    return (
        <html lang={locale}>
            <head>
                <Script src="https://cdn.jsdelivr.net/npm/scrollcue@2.0.0/scrollCue.min.js" />

                <Script id="custom-js" strategy="afterInteractive">
                    {`
                        ${settings.custom_js || ""}
                    `}
                </Script>

                {/* Custom css */}
                <style
                    dangerouslySetInnerHTML={{
                        __html: settings.custom_css || "",
                    }}
                />

                {settings.tracking_code && (
                    <GoogleAnalytics trackingId={settings.tracking_code} />
                )}
            </head>
            <body className={globalFont.className}>
                <BaseLayout
                    footer={footer}
                    key={locale}
                    locale={locale}
                    settings={settings}
                >
                    {children}
                </BaseLayout>
            </body>
        </html>
    );
}
