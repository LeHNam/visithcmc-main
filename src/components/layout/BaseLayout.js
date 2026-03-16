"use client";
import dynamic from "next/dynamic";
import { Toaster } from "sonner";

import Footer from "@/components/layout/Footer";

// Import Header from "@/components/layout/Header";
import { AppProvider } from "./AppContext";

const PageTransition = dynamic(() => import("./PageTransition"), {
    ssr: false,
});

const Header = dynamic(() => import("./Header"), {
    ssr: false,
});

export default function BaseLayout({ children, settings, locale, footer }) {
    return (
        <AppProvider locale={locale} settings={settings}>
            <Header settings={settings} />
            <main>
                <Toaster richColors />
                {children}
            </main>

            <Footer footer={footer} locale={locale} settings={settings} />

            <PageTransition />
        </AppProvider>
    );
}
