"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    BookOpen,
    Users,
    CreditCard,
    Settings,
    LogOut,
    PlusCircle,
    ChevronRight
} from "lucide-react";
import { signOut } from "next-auth/react";

const menuItems = [
    { name: "Vue d'ensemble", icon: LayoutDashboard, path: "/admin" },
    { name: "Formations", icon: BookOpen, path: "/admin/formations" },
    { name: "Inscriptions", icon: Users, path: "/admin/inscriptions" },
    { name: "Paiements", icon: CreditCard, path: "/admin/payments" },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-72 bg-[#1a2b4b] text-white min-h-screen fixed left-0 top-0 pt-10 flex flex-col">
            {/* Logo Admin */}
            <div className="px-10 mb-16">
                <div className="text-xl font-black tracking-tighter uppercase leading-none">
                    PFB <span className="text-[#f59e0b]">ADMIN</span>
                </div>
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mt-2 border-l border-gray-500 pl-3">
                    Management System
                </p>
            </div>

            {/* Navigation Menus */}
            <nav className="flex-grow px-6 space-y-2">
                <p className="px-4 text-[9px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4">TABLEAU DE BORD</p>
                {menuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`flex items-center justify-between px-4 py-4 group transition-all ${isActive
                                    ? "bg-white/10 text-[#f59e0b] border-l-4 border-[#f59e0b]"
                                    : "text-gray-400 hover:text-white hover:bg-white/5 border-l-4 border-transparent"
                                }`}
                        >
                            <div className="flex items-center space-x-4">
                                <item.icon className={`h-4 w-4 ${isActive ? 'text-[#f59e0b]' : 'text-gray-500'}`} />
                                <span className="text-[11px] font-black uppercase tracking-widest">{item.name}</span>
                            </div>
                            {isActive && <ChevronRight className="h-4 w-4" />}
                        </Link>
                    )
                })}
            </nav>

            {/* Bottom Actions */}
            <div className="p-10 border-t border-white/5 space-y-6">
                <Link href="/admin/formations/new" className="flex items-center space-x-3 text-[10px] font-black text-[#f59e0b] uppercase tracking-widest hover:underline">
                    <PlusCircle className="h-4 w-4" />
                    <span>Nouvelle Formation</span>
                </Link>
                <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="flex items-center space-x-3 text-[10px] font-black text-red-400 uppercase tracking-widest hover:text-red-300 transition w-full"
                >
                    <LogOut className="h-4 w-4" />
                    <span>Déconnexion</span>
                </button>
            </div>
        </aside>
    );
}
