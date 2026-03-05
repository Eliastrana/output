import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <>
        <Navbar/>
            <div className="p-4 sm:p-0">
        {children}
            </div>
        <Footer/>
        </>
    );
}
