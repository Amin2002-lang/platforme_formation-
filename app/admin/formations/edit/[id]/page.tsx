"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function EditFormationPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const { id } = resolvedParams;
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        region: "",
        price: "",
        duration: "",
        organizer: "",
        phone: "",
        email: "",
        image: ""
    });

    useEffect(() => {
        const fetchFormation = async () => {
            try {
                const res = await fetch(`/api/formations/${id}`);
                const data = await res.json();
                if (res.ok) {
                    setFormData({
                        ...data,
                        price: data.price.toString()
                    });
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchFormation();
    }, [id]);

    const regions = ["Ouagadougou", "Bobo-Dioulasso", "Koudougou", "Banfora", "Ouahigouya", "Kaya", "Fada N'Gourma", "Dédougou", "En ligne"];
    const categories = ["Tertiaire", "Industrie", "Agriculture", "BTP", "Artisanat", "Informatique & IT", "Gestion & Finance"];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const res = await fetch(`/api/formations/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                router.push("/admin/formations");
                router.refresh();
            } else {
                const err = await res.json();
                alert(err.error || "Une erreur est survenue");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="py-40 text-center"><Loader2 className="h-10 w-10 animate-spin mx-auto text-brand-blue" /></div>;

    return (
        <div className="max-w-4xl space-y-12">
            <div className="flex items-center justify-between">
                <Link href="/admin/formations" className="inline-flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-[#1a2b4b] transition">
                    <ArrowLeft className="h-3 w-3 mr-2" /> Retour à la liste
                </Link>
            </div>

            <div className="bg-white border border-gray-200 shadow-sm p-12">
                <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tighter mb-10 pb-6 border-b border-gray-50">
                    MODIFIER L'OFFRE #{id}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Titre de la formation</label>
                            <input
                                required
                                type="text"
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Catégorie</label>
                            <select
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Description détaillée</label>
                        <textarea
                            required
                            rows={6}
                            className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-bold tracking-wider focus:outline-none focus:border-brand-blue"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Lieu / Région</label>
                            <select
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.region}
                                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                            >
                                {regions.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Coût (FCFA)</label>
                            <input
                                required
                                type="number"
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Durée</label>
                            <input
                                required
                                type="text"
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.duration}
                                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Nom de l'Organisme</label>
                            <input
                                required
                                type="text"
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.organizer}
                                onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Téléphone Contact</label>
                            <input
                                required
                                type="text"
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Responsable</label>
                            <input
                                required
                                type="email"
                                className="w-full p-4 border border-gray-100 bg-gray-50/30 text-[11px] font-black uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-10 border-t border-gray-50 flex gap-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex-grow btn-primary bg-green-700 border-green-700 py-6 flex items-center justify-center space-x-4 font-black uppercase tracking-[0.3em] text-white"
                        >
                            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                                <>
                                    <Save className="h-4 w-4" />
                                    <span>METTRE À JOUR L'OFFRE</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
