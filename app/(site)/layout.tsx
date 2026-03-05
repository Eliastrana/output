import type { ReactNode } from "react";
import { client } from "@/lib/sanity.client";
import { FOOTER_QUERY } from "@/lib/sanity.queries";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type FooterLink = {
    _key: string;
    label: string;
    href: string;
};

type FooterData = {
    copyright?: string;
    facebookUrl?: string;
    instagramUrl?: string;
    links?: FooterLink[];
};

export default async function RootLayout({ children }: { children: ReactNode }) {
    const footerData = await client.fetch<FooterData | null>(FOOTER_QUERY);

    return (
        <>
        <Navbar socials={{ facebookUrl: footerData?.facebookUrl, instagramUrl: footerData?.instagramUrl }} />
            <div className="p-4 sm:p-0">
        {children}
            </div>
        <Footer data={footerData} />
        </>
    );
}
