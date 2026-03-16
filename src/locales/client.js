import { createI18nClient } from "next-international/client";

import { getTranslates } from "@/service/http/common";
// Import en from './en';

export const {
    useI18n,
    useScopedI18n,
    I18nProviderClient,
    useChangeLocale,
    defineLocale,
    useCurrentLocale,
} = createI18nClient(
    {
        en: async () => {
            const res = await getTranslates("en");

            return {
                default: res,
            };
        },
        vi: async () => {
            const res = await getTranslates("vi");

            return {
                default: res,
            };
        },
    },
    {
        /*
         * Uncomment to set base path
         * basePath: '/base',
         * Uncomment to use custom segment name
         * segmentName: 'locale',
         * Uncomment to set fallback locale
         * fallbackLocale: en,
         */
    },
);
