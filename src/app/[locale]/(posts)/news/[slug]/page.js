import { redirect } from "next/navigation";

import { getCurrentLocale } from "@/locales/server";

export default async function NewsRedirect({ params }) {
    const { slug } = await params;
    const currentLocale = await getCurrentLocale();

    return redirect(
        `${currentLocale ? `/${currentLocale}` : ""}/tin-tuc/${slug}`,
    );
}
