"use client";

import { useEffect, useState } from "react";
import { Search, Loader2, CheckCircle2, Clock, AlertCircle, Phone, Mail, User } from "lucide-react";
import Link from "next/link";

interface Inscription {
    id: number;
    status: string;
    createdAt: string;
    user: {
        name: string;
        email: string;
        phone: string;
    };
    formation: {
        title: string;
        price: number;
        organizer: string;
    };
}

export default function AdminInscriptionsPage() {
    const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchInscriptions = async () => {
        try {
            const res = await fetch("/api/inscriptions");
            const data = await res.json();
            if (Array.isArray(data)) {
                setInscriptions(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInscriptions();
    }, []);

    const filtered = inscriptions.filter(ins =>
        ins.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ins.formation.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="RECHERCHER UN ÉLÈVE OU UNE FORMATION..."
                        className="w-full pl-12 pr-4 py-4 border border-gray-200 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center space-x-4 bg-white border border-gray-200 px-6 py-4">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#1a2b4b]">
                        {inscriptions.length} Inscriptions au total
                    </span>
                </div>
            </div>

            <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-10 py-6 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.3em]">
                        LISTE DES INSCRIPTIONS ACTIVES
                    </h3>
                </div>

                {loading ? (
                    <div className="py-32 flex flex-col items-center justify-center text-gray-400">
                        <Loader2 className="h-10 w-10 animate-spin mb-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#1a2b4b]">Chargement MySQL...</span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                    <th className="px-10 py-5">Élève & Contact</th>
                                    <th className="px-10 py-5">Formation Choisie</th>
                                    <th className="px-10 py-5">Date & Heure</th>
                                    <th className="px-10 py-5">Statut Paiement</th>
                                    <th className="px-10 py-5 text-right">Montant</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.length > 0 ? (
                                    filtered.map((ins) => (
                                        <tr key={ins.id} className="hover:bg-gray-50/50 transition">
                                            <td className="px-10 py-6">
                                                <div className="flex items-center space-x-4">
                                                    <div className="h-10 w-10 bg-gray-100 flex items-center justify-center text-[#1a2b4b]">
                                                        <User className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[11px] font-black text-[#1a2b4b] uppercase leading-tight">{ins.user.name}</p>
                                                        <div className="flex items-center space-x-3 mt-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                                                            <span className="flex items-center"><Phone className="h-3 w-3 mr-1" /> {ins.user.phone || "---"}</span>
                                                            <span className="flex items-center"><Mail className="h-3 w-3 mr-1" /> {ins.user.email}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-6">
                                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-tight mb-1">{ins.formation.title}</p>
                                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest italic">{ins.formation.organizer}</p>
                                            </td>
                                            <td className="px-10 py-6">
                                                <div className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                    <Clock className="h-3 w-3 mr-2" />
                                                    {new Date(ins.createdAt).toLocaleDateString('fr-FR')}
                                                </div>
                                            </td>
                                            <td className="px-10 py-6">
                                                <span className={`inline-flex items-center px-3 py-1 text-[9px] font-black uppercase tracking-widest border ${ins.status === "PAID"
                                                        ? "bg-green-50 text-green-700 border-green-100"
                                                        : "bg-orange-50 text-orange-700 border-orange-100"
                                                    }`}>
                                                    {ins.status === "PAID" ? <CheckCircle2 className="h-3 w-3 mr-2" /> : <AlertCircle className="h-3 w-3 mr-2" />}
                                                    {ins.status === "PAID" ? "PAYÉ" : "EN ATTENTE"}
                                                </span>
                                            </td>
                                            <td className="px-10 py-6 text-right font-black text-[#1a2b4b] text-[11px]">
                                                {ins.formation.price.toLocaleString()} FCFA
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-10 py-32 text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">
                                            Aucune inscription trouvée
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
