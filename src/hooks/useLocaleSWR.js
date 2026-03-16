import useSWR from "swr";

import { useCurrentLocale } from "@/locales/client";

const isArray = (value) => Array.isArray(value);

export default function useLocaleSWR(key, fetcher) {
    const currentLocale = useCurrentLocale();
    const { data, error } = useSWR(
        typeof key === "string"
            ? `${currentLocale}.${key}`
            : [...key, currentLocale],
        fetcher,
    );

    return {
        data:
            data && isArray(data)
                ? (data?.filter((item) => Boolean(item)) ?? [])
                : data,
        isLoading: !error && !data,
        isError: error,
    };
}
