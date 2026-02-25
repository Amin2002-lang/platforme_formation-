"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { BookOpen, Heart, User, Mail, Phone, Calendar, Loader2, LogOut, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";

interface Inscription {
    id: number;
    status: string;
    createdAt: string;
    formation: {
        id: number;
        title: string;
        image: string;
        organizer: string;
        price: number;
        duration: string;
    };
}

interface Favorite {
    id: number;
    formation: {
        id: number;
        title: string;
        image: string;
        organizer: string;
        price: number;
    };
}

export default function ProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
    const [favorites, setFavorites] = useState<Favorite[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<"inscriptions" | "favorites">("inscriptions");

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    useEffect(() => {
        if (session) {
            Promise.all([
                fetch("/api/inscriptions").then(res => res.json()),
                fetch("/api/favorites").then(res => res.json())
            ]).then(([insData, favData]) => {
                if (Array.isArray(insData)) setInscriptions(insData);
                if (Array.isArray(favData)) setFavorites(favData);
                setLoading(false);
            });
        }
    }, [session]);

    const removeFavorite = async (formationId: number) => {
        try {
            const res = await fetch(`/api/favorites?formationId=${formationId}`, { method: "DELETE" });
            if (res.ok) {
                setFavorites(favorites.filter(f => f.formation.id !== formationId));
            }
        } catch (error) {
            console.error(error);
        }
    };

    if (status === "loading" || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-32">
                <Loader2 className="h-10 w-10 animate-spin text-brand-blue" />
            </div>
        );
    }

    if (!session) return null;

    return (
        <div className="bg-gray-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header Profil */}
                <div className="bg-white border border-gray-200 p-10 mb-12 shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div className="flex items-center space-x-6">
                            <div className="h-20 w-20 bg-[#1a2b4b] text-white flex items-center justify-center text-3xl font-black">
                                {session.user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tighter mb-2">{session.user?.name}</h1>
                                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <span className="flex items-center"><Mail className="h-3 w-3 mr-2" /> {session.user?.email}</span>
                                    <span className="flex items-center"><User className="h-3 w-3 mr-2" /> Élève</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => signOut({ callbackUrl: '/' })}
                            className="btn-secondary flex items-center space-x-2 text-red-600 border-red-200 hover:bg-red-50"
                        >
                            <LogOut className="h-4 w-4" />
                            <span>Déconnexion</span>
                        </button>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <div className="flex space-x-2 mb-8 border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab("inscriptions")}
                        className={`px-8 py-4 text-[11px] font-black uppercase tracking-[0.3em] transition-all ${activeTab === "inscriptions"
                                ? "text-[#1a2b4b] border-b-4 border-[#f59e0b]"
                                : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        <BookOpen className="h-4 w-4 inline mr-2" />
                        Mes Formations ({inscriptions.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("favorites")}
                        className={`px-8 py-4 text-[11px] font-black uppercase tracking-[0.3em] transition-all ${activeTab === "favorites"
                                ? "text-[#1a2b4b] border-b-4 border-[#f59e0b]"
                                : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        <Heart className="h-4 w-4 inline mr-2" />
                        Favoris ({favorites.length})
                    </button>
                </div>

                {/* Content */}
                {activeTab === "inscriptions" && (
                    <div className="space-y-6">
                        {inscriptions.length > 0 ? (
                            inscriptions.map((ins) => (
                                <div key={ins.id} className="bg-white border border-gray-200 p-8 shadow-sm hover:shadow-md transition flex flex-col md:flex-row gap-8">
                                    <img src={ins.formation.image} alt={ins.formation.title} className="w-full md:w-48 h-32 object-cover bg-gray-100" />
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-lg font-black text-[#1a2b4b] uppercase tracking-tight mb-2">{ins.formation.title}</h3>
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{ins.formation.organizer}</p>
                                            </div>
                                            <span className="inline-flex items-center px-4 py-2 text-[9px] font-black uppercase tracking-widest bg-green-50 text-green-700 border border-green-100">
                                                <CheckCircle2 className="h-3 w-3 mr-2" />
                                                {ins.status === "PAID" ? "PAYÉ" : "EN ATTENTE"}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">
                                            <span className="flex items-center"><Calendar className="h-3 w-3 mr-2" /> Inscrit le {new Date(ins.createdAt).toLocaleDateString('fr-FR')}</span>
                                            <span>Durée: {ins.formation.duration}</span>
                                            <span className="font-black text-[#1a2b4b]">{ins.formation.price.toLocaleString()} FCFA</span>
                                        </div>
                                        <Link href={`/formations/${ins.formation.id}`} className="btn-secondary inline-block">
                                            Voir les Détails
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="bg-white border border-gray-200 p-20 text-center">
                                <BookOpen className="h-16 w-16 mx-auto text-gray-200 mb-6" />
                                <p className="text-[12px] font-black text-gray-300 uppercase tracking-[0.3em] mb-8">Aucune formation inscrite</p>
                                <Link href="/formations" className="btn-primary bg-[#1a2b4b] border-[#1a2b4b]">
                                    Découvrir les Formations
                                </Link>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "favorites" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {favorites.length > 0 ? (
                            favorites.map((fav) => (
                                <div key={fav.id} className="bg-white border border-gray-200 shadow-sm hover:shadow-md transition">
                                    <img src={fav.formation.image} alt={fav.formation.title} className="w-full h-48 object-cover bg-gray-100" />
                                    <div className="p-6">
                                        <h3 className="text-base font-black text-[#1a2b4b] uppercase tracking-tight mb-2">{fav.formation.title}</h3>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">{fav.formation.organizer}</p>
                                        <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                            <span className="text-sm font-black text-[#1a2b4b]">{fav.formation.price.toLocaleString()} FCFA</span>
                                            <div className="flex space-x-2">
                                                <Link href={`/formations/${fav.formation.id}`} className="btn-secondary text-xs py-2">
                                                    Voir
                                                </Link>
                                                <button
                                                    onClick={() => removeFavorite(fav.formation.id)}
                                                    className="btn-secondary text-xs py-2 text-red-600 border-red-200 hover:bg-red-50"
                                                >
                                                    Retirer
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-2 bg-white border border-gray-200 p-20 text-center">
                                <Heart className="h-16 w-16 mx-auto text-gray-200 mb-6" />
                                <p className="text-[12px] font-black text-gray-300 uppercase tracking-[0.3em] mb-8">Aucun favori enregistré</p>
                                <Link href="/formations" className="btn-primary bg-[#1a2b4b] border-[#1a2b4b]">
                                    Parcourir le Catalogue
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
