"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, User, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

export default function Header() {
    const { data: session, status } = useSession();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Fermer le menu si on clique ailleurs
    useEffect(() => {
        const handleClickOutside = () => setShowProfileMenu(false);
        if (showProfileMenu) {
            window.addEventListener('click', handleClickOutside);
        }
        return () => window.removeEventListener('click', handleClickOutside);
    }, [showProfileMenu]);

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-[#1a2b4b] py-2" : "bg-[#1a2b4b] py-4"
            }`}>
            <div className="container mx-auto px-4 flex justify-between items-center max-w-7xl">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <img
                        src="/images/logo-pfb.png"
                        alt="PFB Logo"
                        className="h-12 md:h-14 w-auto"
                    />
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex items-center space-x-10">
                    <Link href="/" className="text-white hover:text-yellow-300 transition font-bold text-[11px] uppercase tracking-[0.2em]">Accueil</Link>
                    <Link href="/formations" className="text-white hover:text-yellow-300 transition font-bold text-[11px] uppercase tracking-[0.2em]">Formations</Link>
                    <Link href="/contact" className="text-white hover:text-yellow-300 transition font-bold text-[11px] uppercase tracking-[0.2em]">Contact</Link>
                </nav>

                {/* Auth & Profile */}
                <div className="hidden lg:flex items-center space-x-6">
                    {status === "authenticated" ? (
                        <div className="relative">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowProfileMenu(!showProfileMenu);
                                }}
                                className="flex items-center space-x-3 bg-white/10 hover:bg-white/20 px-4 py-2 transition border border-white/20"
                            >
                                <div className="bg-[#f59e0b] h-8 w-8 flex items-center justify-center text-[#1a2b4b] font-black">
                                    {session.user?.name?.charAt(0).toUpperCase() || "U"}
                                </div>
                                <span className="text-white font-bold text-[11px] uppercase tracking-widest truncate max-w-[120px]">
                                    {session.user?.name?.split(" ")[0]}
                                </span>
                                <ChevronDown className={`h-4 w-4 text-white transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Dropdown Menu */}
                            {showProfileMenu && (
                                <div className="absolute right-0 mt-2 w-56 bg-white shadow-2xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2">
                                    <div className="px-4 py-3 border-b border-gray-50 mb-2">
                                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Connecté en tant que</p>
                                        <p className="text-[11px] font-black text-[#1a2b4b] truncate">{session.user?.email}</p>
                                    </div>
                                    <Link href="/profile" className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 text-[10px] font-black text-gray-600 uppercase tracking-widest">
                                        <User className="h-4 w-4" />
                                        <span>Mon Profil</span>
                                    </Link>
                                    <Link href="/profile" className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 text-[10px] font-black text-gray-600 uppercase tracking-widest">
                                        <LayoutDashboard className="h-4 w-4" />
                                        <span>Mes Inscriptions</span>
                                    </Link>
                                    <div className="border-t border-gray-50 mt-2 pt-2">
                                        <button
                                            onClick={() => signOut({ callbackUrl: '/' })}
                                            className="flex items-center space-x-3 px-4 py-3 hover:bg-red-50 text-[10px] font-black text-red-600 uppercase tracking-widest w-full text-left"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            <span>Déconnexion</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link href="/login" className="text-white hover:text-yellow-300 font-bold text-[11px] uppercase tracking-[0.2em]">Connexion</Link>
                            <Link href="/register" className="btn-primary">
                                S'inscrire
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile menu button */}
                <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white p-2">
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-[#1a2b4b] border-t border-white/10 p-8 absolute w-full">
                    <nav className="flex flex-col space-y-6">
                        {status === "authenticated" && (
                            <div className="flex items-center space-x-4 pb-6 border-b border-white/10">
                                <div className="bg-[#f59e0b] h-10 w-10 flex items-center justify-center text-[#1a2b4b] font-black">
                                    {session.user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <p className="text-white font-black text-xs uppercase tracking-widest">{session.user?.name}</p>
                                    <p className="text-white/50 text-[10px] uppercase font-bold tracking-widest">{session.user?.email}</p>
                                </div>
                            </div>
                        )}
                        <Link href="/" onClick={() => setIsOpen(false)} className="text-white font-bold uppercase text-xs tracking-widest hover:text-yellow-300">Accueil</Link>
                        <Link href="/formations" onClick={() => setIsOpen(false)} className="text-white font-bold uppercase text-xs tracking-widest hover:text-yellow-300">Formations</Link>

                        {status === "authenticated" ? (
                            <>
                                <Link href="/profile" onClick={() => setIsOpen(false)} className="text-white font-bold uppercase text-xs tracking-widest hover:text-yellow-300">Mon Profil</Link>
                                <button onClick={() => signOut()} className="text-red-400 font-bold uppercase text-xs tracking-widest text-left">Déconnexion</button>
                            </>
                        ) : (
                            <>
                                <Link href="/register" onClick={() => setIsOpen(false)} className="text-white font-bold uppercase text-xs tracking-widest hover:text-yellow-300">Inscription</Link>
                                <Link href="/login" onClick={() => setIsOpen(false)} className="text-white font-bold uppercase text-xs tracking-widest hover:text-yellow-300">Connexion</Link>
                            </>
                        )}
                        <Link href="/contact" onClick={() => setIsOpen(false)} className="text-white font-bold uppercase text-xs tracking-widest hover:text-yellow-300">Contact</Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
