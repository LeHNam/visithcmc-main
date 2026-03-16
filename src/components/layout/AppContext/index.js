"use client";
import React, { useEffect, useMemo, useState } from "react";

import { I18nProviderClient, useCurrentLocale } from "@/locales/client";
import { setCurrentLocale } from "@/service/pb";

const AppContext = React.createContext();

export function AppProvider({ children, locale, settings }) {
    const value = useMemo(() => {
        return [settings];
    }, [settings]);

    const currentLocale = useCurrentLocale();

    useEffect(() => {
        setCurrentLocale(currentLocale);
    }, [currentLocale]);

    return (
        <AppContext.Provider value={value}>
            <I18nProviderClient locale={locale}>{children}</I18nProviderClient>
        </AppContext.Provider>
    );
}

export function useAppContext() {
    const context = React.useContext(AppContext);

    if (!context) {
        throw new Error("useAppContext must be used within a AppProvider");
    }

    const [settings] = context;

    return {
        settings,
    };
}

export default AppContext;
