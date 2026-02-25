"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2, Search, ExternalLink, Loader2 } from "lucide-react";
import { Formation } from "@/components/FormationCard";

export default function AdminFormationsList() {
    const [formations, setFormations] = useState<Formation[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchFormations = async () => {
        try {
            const res = await fetch("/api/formations");
            const data = await res.json();
            setFormations(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFormations();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm("Voulez-vous vraiment supprimer cette formation ?")) return;

        try {
            const res = await fetch(`/api/formations/${id}`, { method: "DELETE" });
            if (res.ok) {
                setFormations(formations.filter(f => f.id !== id));
            } else {
                alert("Erreur lors de la suppression");
            }
        } catch (error) {
            console.error(error);
        }
    };

    const filtered = formations.filter(f =>
        f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.organizer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="RECHERCHER DANS LE CATALOGUE..."
                        className="w-full pl-12 pr-4 py-4 border border-gray-200 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Link href="/admin/formations/new" className="btn-primary flex items-center bg-[#f59e0b] border-[#f59e0b] text-[#1a2b4b]">
                    <Plus className="h-4 w-4 mr-2" /> AJOUTER UNE FORMATION
                </Link>
            </div>

            <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-10 py-6 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.3em]">
                        RÉPERTOIRE DES OFFRES ({filtered.length})
                    </h3>
                </div>

                {loading ? (
                    <div className="py-32 flex flex-col items-center justify-center text-gray-400">
                        <Loader2 className="h-10 w-10 animate-spin mb-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#1a2b4b]">Synchronisation MySQL...</span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                    <th className="px-10 py-5">Identifiant & Formation</th>
                                    <th className="px-10 py-5">Organisateur</th>
                                    <th className="px-10 py-5">Région</th>
                                    <th className="px-10 py-5">Investissement</th>
                                    <th className="px-10 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map((formation) => (
                                    <tr key={formation.id} className="hover:bg-gray-50/50 transition">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center space-x-4">
                                                <div className="text-[10px] font-black text-gray-300 w-8">#{formation.id}</div>
                                                <div>
                                                    <p className="text-[11px] font-black text-[#1a2b4b] uppercase leading-tight mb-1">{formation.title}</p>
                                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{formation.category}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-[10px] font-black text-gray-600 uppercase tracking-tight">{formation.organizer}</td>
                                        <td className="px-10 py-6 text-[10px] font-black text-gray-600 uppercase tracking-tight">{formation.region}</td>
                                        <td className="px-10 py-6 font-black text-[#1a2b4b] text-[11px]">{Number(formation.price).toLocaleString()} FCFA</td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex justify-end space-x-2">
                                                <Link href={`/formations/${formation.id}`} target="_blank" className="p-2 text-gray-400 hover:text-brand-blue transition">
                                                    <ExternalLink className="h-4 w-4" />
                                                </Link>
                                                <Link href={`/admin/formations/edit/${formation.id}`} className="p-2 text-gray-400 hover:text-brand-blue transition">
                                                    <Edit className="h-4 w-4" />
                                                </Link>
                                                <button onClick={() => handleDelete(formation.id)} className="p-2 text-gray-400 hover:text-red-600 transition">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
