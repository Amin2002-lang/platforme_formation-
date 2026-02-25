import { prisma } from "@/lib/prisma";
import { BookOpen, Users, CreditCard, TrendingUp, Download } from "lucide-react";
import Link from "next/link";
import AdminCharts from "@/components/AdminCharts";
import ExportButton from "@/components/ExportButton";

export default async function AdminDashboard() {
    // RÉCUPÉRATION DES VRAIES DONNÉES DEPUIS MYSQL
    const [userCount, formationCount, inscriptionCount, allInscriptions] = await Promise.all([
        prisma.user.count(),
        prisma.formation.count(),
        prisma.inscription.count(),
        prisma.inscription.findMany({
            include: {
                user: true,
                formation: true
            },
            orderBy: { createdAt: 'desc' }
        })
    ]);

    // Calcul du Revenu Total
    const totalRevenue = allInscriptions.reduce((acc, curr) => acc + curr.formation.price, 0);

    // Préparation des données pour les graphiques
    // 1. Évolution des inscriptions (7 derniers jours)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const inscriptionHistory = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(sevenDaysAgo);
        date.setDate(date.getDate() + i);
        const dateStr = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });

        const count = allInscriptions.filter(ins =>
            new Date(ins.createdAt).toDateString() === date.toDateString()
        ).length;

        inscriptionHistory.push({ date: dateStr, count });
    }

    // 2. Revenus par formation
    const formationRevenueMap: Record<string, number> = {};
    allInscriptions.forEach(ins => {
        const title = ins.formation.title;
        formationRevenueMap[title] = (formationRevenueMap[title] || 0) + ins.formation.price;
    });

    const revenueByFormation = Object.entries(formationRevenueMap)
        .map(([name, value]) => ({ name: name.length > 15 ? name.substring(0, 15) + '...' : name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);

    const stats = [
        { name: "Utilisateurs", value: userCount.toString(), icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
        { name: "Formations", value: formationCount.toString(), icon: BookOpen, color: "text-[#f59e0b]", bg: "bg-orange-50" },
        { name: "Inscriptions", value: inscriptionCount.toString(), icon: CreditCard, color: "text-green-600", bg: "bg-green-50" },
        { name: "Revenu Total", value: `${totalRevenue.toLocaleString()} FCFA`, icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
    ];

    const recentInscriptions = allInscriptions.slice(0, 5);

    // Données pour l'export CSV
    const exportData = allInscriptions.map(ins => ({
        ID: ins.id,
        Eleve: ins.user.name,
        Email: ins.user.email,
        Formation: ins.formation.title,
        Prix: ins.formation.price,
        Statut: ins.status,
        Date: new Date(ins.createdAt).toLocaleDateString()
    }));

    return (
        <div className="space-y-12">
            {/* Header with Export */}
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-black text-[#1a2b4b] uppercase tracking-tighter">Tableau de Bord</h2>
                <ExportButton data={exportData} filename="rapport_PFB" label="Exporter Rapport Mensuel" />
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white border border-gray-200 p-8 shadow-sm group hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`${stat.bg} ${stat.color} p-4`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                        </div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">{stat.name}</p>
                        <h3 className="text-3xl font-black text-[#1a2b4b] tracking-tighter">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <AdminCharts data={inscriptionHistory} revenueData={revenueByFormation} />

            {/* Recent Activity Table */}
            <div className="bg-white border border-gray-200 shadow-sm">
                <div className="px-10 py-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.3em]">Dernières Inscriptions Réelles</h3>
                    <Link href="/admin/inscriptions" className="text-[10px] font-black text-brand-blue uppercase tracking-widest hover:underline">Voir tout</Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                                <th className="px-10 py-5">Élève</th>
                                <th className="px-10 py-5">Formation</th>
                                <th className="px-10 py-5">Date</th>
                                <th className="px-10 py-5 text-right">Montant</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {recentInscriptions.length > 0 ? (
                                recentInscriptions.map((insc) => (
                                    <tr key={insc.id} className="hover:bg-gray-50 transition">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center space-x-4">
                                                <div className="h-8 w-8 bg-[#1a2b4b] text-white flex items-center justify-center font-black text-xs">
                                                    {insc.user.name?.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-[11px] font-black text-[#1a2b4b] uppercase">{insc.user.name}</p>
                                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{insc.user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-[10px] font-black text-gray-600 uppercase tracking-tight">
                                            {insc.formation.title}
                                        </td>
                                        <td className="px-10 py-6 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                            {new Date(insc.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-10 py-6 text-right font-black text-[#1a2b4b] text-[11px]">
                                            {insc.formation.price.toLocaleString()} FCFA
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-10 py-20 text-center text-[10px] font-black text-gray-300 uppercase tracking-widest">
                                        Aucune inscription enregistrée dans la base
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
