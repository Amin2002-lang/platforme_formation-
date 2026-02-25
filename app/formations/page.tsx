"use client";

import { useEffect, useState } from "react";
import { Search, Filter, MapPin, Tag, Loader2, Heart } from "lucide-react";
import FormationCard, { Formation } from "@/components/FormationCard";
import { useSession } from "next-auth/react";

export default function FormationsPage() {
    const { data: session } = useSession();
    const [formations, setFormations] = useState<Formation[]>([]);
    const [favorites, setFavorites] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedRegion, setSelectedRegion] = useState("all");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const regions = ["Ouagadougou", "Bobo-Dioulasso", "Koudougou", "Banfora", "Ouahigouya", "Kaya", "Fada N'Gourma", "Dédougou", "En ligne"];
    const categories = ["Tertiaire", "Industrie", "Agriculture", "BTP", "Artisanat", "Informatique & IT", "Gestion & Finance"];

    useEffect(() => {
        fetch("/api/formations")
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setFormations(data);
                }
                setLoading(false);
            });

        if (session) {
            fetch("/api/favorites")
                .then(res => res.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        setFavorites(data.map((f: any) => f.formation.id));
                    }
                });
        }
    }, [session]);

    const toggleFavorite = async (formationId: number) => {
        if (!session) {
            alert("Connectez-vous pour ajouter des favoris");
            return;
        }

        const isFavorite = favorites.includes(formationId);

        try {
            if (isFavorite) {
                const res = await fetch(`/api/favorites?formationId=${formationId}`, { method: "DELETE" });
                if (res.ok) {
                    setFavorites(favorites.filter(id => id !== formationId));
                }
            } else {
                const res = await fetch("/api/favorites", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ formationId })
                });
                if (res.ok) {
                    setFavorites([...favorites, formationId]);
                }
            }
        } catch (error) {
            console.error(error);
        }
    };

    const filtered = formations.filter(f => {
        const matchSearch = f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            f.organizer.toLowerCase().includes(searchTerm.toLowerCase());
        const matchRegion = selectedRegion === "all" || f.region === selectedRegion;
        const matchCategory = selectedCategory === "all" || f.category === selectedCategory;
        return matchSearch && matchRegion && matchCategory;
    });

    return (
        <div className="bg-gray-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-16 text-center">
                    <h1 className="text-5xl font-black text-[#1a2b4b] uppercase tracking-tighter leading-none mb-6">
                        CATALOGUE DES FORMATIONS
                    </h1>
                    <p className="text-gray-400 text-[11px] font-bold uppercase tracking-[0.3em] max-w-2xl mx-auto">
                        Découvrez {formations.length} opportunités de formation professionnelle au Burkina Faso
                    </p>
                </div>

                {/* Filters Section */}
                <div className="bg-white border border-gray-200 p-8 mb-12 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="RECHERCHER UNE FORMATION..."
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue bg-gray-50"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Region Filter */}
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <select
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue bg-gray-50 appearance-none"
                                value={selectedRegion}
                                onChange={(e) => setSelectedRegion(e.target.value)}
                            >
                                <option value="all">TOUTES LES RÉGIONS</option>
                                {regions.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <Tag className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <select
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue bg-gray-50 appearance-none"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="all">TOUTES LES CATÉGORIES</option>
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Results Count */}
                    <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                            <Filter className="h-3 w-3 inline mr-2" />
                            {filtered.length} résultat{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}
                        </p>
                        {(searchTerm || selectedRegion !== "all" || selectedCategory !== "all") && (
                            <button
                                onClick={() => {
                                    setSearchTerm("");
                                    setSelectedRegion("all");
                                    setSelectedCategory("all");
                                }}
                                className="text-[10px] font-black text-red-600 uppercase tracking-widest hover:underline"
                            >
                                Réinitialiser les filtres
                            </button>
                        )}
                    </div>
                </div>

                {/* Formations Grid */}
                {loading ? (
                    <div className="py-32 flex flex-col items-center justify-center">
                        <Loader2 className="h-12 w-12 animate-spin text-brand-blue mb-6" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Chargement du catalogue...</span>
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filtered.map((formation) => (
                            <div key={formation.id} className="relative">
                                {session && (
                                    <button
                                        onClick={() => toggleFavorite(formation.id)}
                                        className={`absolute top-4 right-4 z-10 p-3 transition-all ${favorites.includes(formation.id)
                                                ? "bg-red-500 text-white"
                                                : "bg-white/90 text-gray-400 hover:text-red-500"
                                            } shadow-lg`}
                                    >
                                        <Heart className={`h-4 w-4 ${favorites.includes(formation.id) ? 'fill-current' : ''}`} />
                                    </button>
                                )}
                                <FormationCard formation={formation} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white border border-gray-200 p-20 text-center">
                        <Search className="h-16 w-16 mx-auto text-gray-200 mb-6" />
                        <p className="text-[12px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Aucune formation trouvée</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Essayez de modifier vos critères de recherche</p>
                    </div>
                )}
            </div>
        </div>
    );
}
