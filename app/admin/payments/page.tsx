"use client";

import { useEffect, useState } from "react";
import { CreditCard, DollarSign, Wallet, ArrowUpRight, Loader2, Calendar } from "lucide-react";

interface Payment {
    id: number;
    status: string;
    createdAt: string;
    formation: {
        title: string;
        price: number;
    };
    user: {
        name: string;
    };
}

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/inscriptions")
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setPayments(data);
                setLoading(false);
            });
    }, []);

    const totalRevenue = payments
        .filter(p => p.status === "PAID")
        .reduce((acc, curr) => acc + curr.formation.price, 0);

    const stats = [
        { name: "Recettes Totales", value: `${totalRevenue.toLocaleString()} FCFA`, icon: Wallet, color: "text-green-600", bg: "bg-green-50" },
        { name: "Paiements Validés", value: payments.filter(p => p.status === "PAID").length.toString(), icon: CreditCard, color: "text-blue-600", bg: "bg-blue-50" },
        { name: "Moyenne / Vente", value: payments.length > 0 ? `${Math.round(totalRevenue / payments.length).toLocaleString()} FCFA` : "0 FCFA", icon: DollarSign, color: "text-[#f59e0b]", bg: "bg-orange-50" },
    ];

    return (
        <div className="space-y-12">
            {/* Header Financial */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white border border-gray-200 p-8 shadow-sm">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`${stat.bg} ${stat.color} p-4`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                            <ArrowUpRight className="h-4 w-4 text-gray-200" />
                        </div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">{stat.name}</p>
                        <h3 className="text-3xl font-black text-[#1a2b4b] tracking-tighter">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Financial Ledger */}
            <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-10 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.3em]">JOURNAL DES TRANSACTIONS</h3>
                    <div className="flex items-center space-x-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <Calendar className="h-3 w-3" />
                        <span>Février 2026</span>
                    </div>
                </div>

                {loading ? (
                    <div className="py-32 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-brand-blue" /></div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                    <th className="px-10 py-5">Référence</th>
                                    <th className="px-10 py-5">Client</th>
                                    <th className="px-10 py-5">Libellé de Formation</th>
                                    <th className="px-10 py-5">Méthode</th>
                                    <th className="px-10 py-5 text-right">Montant Collecté</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {payments.map((p) => (
                                    <tr key={p.id} className="hover:bg-gray-50/50 transition">
                                        <td className="px-10 py-6 text-[10px] font-black text-gray-300 tracking-widest">
                                            TRX-{p.id.toString().padStart(6, '0')}
                                        </td>
                                        <td className="px-10 py-6 text-[11px] font-black text-[#1a2b4b] uppercase">
                                            {p.user.name}
                                        </td>
                                        <td className="px-10 py-6 text-[10px] font-black text-gray-600 uppercase tracking-tight">
                                            {p.formation.title}
                                        </td>
                                        <td className="px-10 py-6">
                                            <span className="text-[9px] font-black bg-gray-100 px-3 py-1 border border-gray-200 uppercase tracking-widest text-gray-500">Mobile Money</span>
                                        </td>
                                        <td className="px-10 py-6 text-right font-black text-green-700 text-[11px]">
                                            + {p.formation.price.toLocaleString()} FCFA
                                        </td>
                                    </tr>
                                ))}
                                {payments.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-10 py-32 text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">
                                            Aucune transaction enregistrée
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
