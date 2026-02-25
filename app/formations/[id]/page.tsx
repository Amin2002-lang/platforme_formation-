"use client";

import { use, useState, useEffect } from "react";
import { Clock, MapPin, CheckCircle2, Phone, Mail, Building2, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Formation } from "@/components/FormationCard";

export default function FormationDetails({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const { id } = resolvedParams;

    const [formation, setFormation] = useState<Formation | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFormation = async () => {
            try {
                const response = await fetch(`/api/formations/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setFormation(data);
                }
            } catch (error) {
                console.error("Erreur lors de la récupération de la formation:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFormation();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white pt-32">
                <Loader2 className="h-12 w-12 animate-spin text-brand-blue" />
            </div>
        );
    }

    if (!formation) {
        return (
            <div className="bg-white min-h-screen pt-32 pb-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl font-black text-[#1a2b4b] mb-4 uppercase">Offre non disponible</h1>
                    <p className="text-gray-500 mb-8 font-medium">L'annonce que vous recherchez n'existe plus ou a été déplacée.</p>
                    <Link href="/formations" className="btn-primary inline-block">
                        RETOUR AU CATALOGUE
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            {/* Project Header - Flat Corporate */}
            <section className="bg-gray-50 border-b border-gray-100 pt-32 pb-16">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
                        <Link href="/formations" className="hover:text-brand-blue transition">Catalogue</Link>
                        <span>/</span>
                        <span className="text-[#1a2b4b]">{formation.category}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-8">
                            <h1 className="text-4xl md:text-5xl font-black text-[#1a2b4b] mb-8 leading-tight uppercase tracking-tight">
                                {formation.title}
                            </h1>

                            <div className="flex flex-wrap gap-10 mb-10 pb-10 border-b border-gray-200">
                                <div className="flex items-center">
                                    <MapPin className="h-5 w-5 text-brand-blue mr-3" />
                                    <div>
                                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Localisation</div>
                                        <div className="text-sm font-bold text-[#1a2b4b] uppercase">{formation.region}</div>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Clock className="h-5 w-5 text-brand-blue mr-3" />
                                    <div>
                                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Durée</div>
                                        <div className="text-sm font-bold text-[#1a2b4b] uppercase">{formation.duration}</div>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Building2 className="h-5 w-5 text-brand-blue mr-3" />
                                    <div>
                                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Organisateur</div>
                                        <div className="text-sm font-bold text-[#1a2b4b] uppercase">{formation.organizer}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="prose max-w-none">
                                <h3 className="text-sm font-black text-[#1a2b4b] uppercase tracking-widest mb-6 border-l-4 border-brand-blue pl-4">Description du programme</h3>
                                <p className="text-gray-600 text-lg leading-relaxed font-medium mb-12">
                                    {formation.description}
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-sm font-black text-[#1a2b4b] uppercase tracking-widest mb-6 border-l-4 border-brand-blue pl-4">Pré-requis & Inclus</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-4 p-6 bg-white border border-gray-100">
                                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                                        <span className="text-[#1a2b4b] font-bold text-[11px] uppercase tracking-tight">Attestation de fin de formation</span>
                                    </div>
                                    <div className="flex items-center space-x-4 p-6 bg-white border border-gray-100">
                                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                                        <span className="text-[#1a2b4b] font-bold text-[11px] uppercase tracking-tight">Support de cours inclus</span>
                                    </div>
                                    <div className="flex items-center space-x-4 p-6 bg-white border border-gray-100">
                                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                                        <span className="text-[#1a2b4b] font-bold text-[11px] uppercase tracking-tight">Accompagnement post-formation</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar - Actions & Contact */}
                        <div className="lg:col-span-4">
                            <div className="bg-[#1a2b4b] p-10 text-white rounded-none sticky top-32 border-t-8 border-[#f59e0b]">
                                <div className="mb-10 pb-8 border-b border-white/10">
                                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Coût de la formation</div>
                                    <div className="text-3xl font-black">
                                        {Number(formation.price) === 0 ? "GRATUIT" : `${Number(formation.price).toLocaleString()} FCFA`}
                                    </div>
                                </div>

                                <div className="space-y-8 mb-10">
                                    <Link
                                        href={`/checkout?id=${formation.id}`}
                                        className="btn-primary w-full block text-center py-4 bg-[#f59e0b] hover:bg-[#d98c06] text-[#1a2b4b]"
                                    >
                                        S'INSCRIRE MAINTENANT
                                    </Link>

                                    <div className="relative pt-4 text-center">
                                        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10"></div>
                                        <span className="relative bg-[#1a2b4b] px-4 text-[10px] font-black text-gray-500 uppercase tracking-widest -top-2">OU</span>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-[10px] font-black uppercase tracking-widest text-[#f59e0b] mb-4">Contacter le centre</h3>
                                        <div className="flex items-center space-x-4 text-sm font-bold">
                                            <Phone className="h-4 w-4 text-white opacity-50" />
                                            <span>{formation.phone}</span>
                                        </div>
                                        <div className="flex items-center space-x-4 text-sm font-bold">
                                            <Mail className="h-4 w-4 text-white opacity-50" />
                                            <span className="truncate">{formation.email}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] leading-relaxed border-t border-white/10 pt-8 italic">
                                    Le paiement via PFB garantit votre place et sécurise votre transaction via Orange Money ou Moov Money.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
