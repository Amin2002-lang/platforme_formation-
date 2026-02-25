"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { usePathname } from "next/navigation";

export default function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminPage = pathname?.startsWith('/admin');

    return (
        <Providers>
            {!isAdminPage && <Header />}
            <main className="flex-grow">
                {children}
            </main>
            {!isAdminPage && <Footer />}
        </Providers>
    );
}
