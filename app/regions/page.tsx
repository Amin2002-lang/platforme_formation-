"use client";

import { useState } from "react";
import { MapPin, Info, ArrowRight, Building2 } from "lucide-react";
import Link from "next/link";

const regionsData = [
    { id: "hauts-bassins", name: "Hauts-Bassins", city: "Bobo-Dioulasso", formationsCount: 12, color: "bg-blue-500" },
    { id: "centre", name: "Centre", city: "Ouagadougou", formationsCount: 25, color: "bg-brand-blue" },
    { id: "boucle-mouhoun", name: "Boucle du Mouhoun", city: "Dédougou", formationsCount: 8, color: "bg-blue-400" },
    { id: "cascades", name: "Cascades", city: "Banfora", formationsCount: 5, color: "bg-blue-300" },
    { id: "centre-est", name: "Centre-Est", city: "Tenkodogo", formationsCount: 4, color: "bg-blue-600" },
    { id: "centre-nord", name: "Centre-Nord", city: "Kaya", formationsCount: 6, color: "bg-blue-700" },
    { id: "centre-ouest", name: "Centre-Ouest", city: "Koudougou", formationsCount: 9, color: "bg-indigo-500" },
    { id: "centre-sud", name: "Centre-Sud", city: "Manga", formationsCount: 3, color: "bg-indigo-400" },
    { id: "est", name: "Est", city: "Fada N'Gourma", formationsCount: 7, color: "bg-indigo-600" },
    { id: "plateau-central", name: "Plateau-Central", city: "Ziniaré", formationsCount: 5, color: "bg-indigo-700" },
    { id: "nord", name: "Nord", city: "Ouahigouya", formationsCount: 10, color: "bg-sky-500" },
    { id: "sahel", name: "Sahel", city: "Dori", formationsCount: 2, color: "bg-sky-600" },
    { id: "sud-ouest", name: "Sud-Ouest", city: "Gaoua", formationsCount: 4, color: "bg-sky-400" },
];

export default function RegionsPage() {
    const [selectedRegion, setSelectedRegion] = useState(regionsData[1]); // Centre by default

    return (
        <div className="bg-brand-grey-light min-h-screen pb-20">
            <div className="bg-brand-blue-dark text-white py-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold mb-4">Formations par Région</h1>
                    <p className="text-blue-100 max-w-2xl">
                        Cliquez sur une région pour voir les opportunités de formation disponibles localement.
                        Nous couvrons l'ensemble des 13 régions du Burkina Faso.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Conceptual Map Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative min-h-[500px] flex items-center justify-center overflow-hidden">
                            {/* Simplified Conceptual Map Grid */}
                            <div className="grid grid-cols-4 md:grid-cols-5 gap-4 w-full max-w-2xl relative z-10">
                                {regionsData.map((region) => (
                                    <button
                                        key={region.id}
                                        onClick={() => setSelectedRegion(region)}
                                        className={`aspect-square p-2 rounded-2xl flex flex-col items-center justify-center transition-all transform hover:scale-105 ${selectedRegion.id === region.id
                                                ? `${region.color} text-white shadow-lg ring-4 ring-white`
                                                : "bg-gray-50 text-brand-grey-dark hover:bg-white hover:shadow-md border border-gray-100"
                                            }`}
                                    >
                                        <MapPin className={`h-6 w-6 mb-2 ${selectedRegion.id === region.id ? "text-white" : "text-brand-blue"}`} />
                                        <span className="text-[10px] font-bold text-center leading-tight uppercase">{region.name}</span>
                                    </button>
                                ))}
                            </div>

                            {/* Decorative map elements */}
                            <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Burkina_Faso_location_map.svg" alt="BF Map Background" className="w-full h-full object-contain" />
                            </div>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-2xl flex items-start space-x-4 border border-blue-100">
                            <Info className="h-6 w-6 text-brand-blue flex-shrink-0" />
                            <p className="text-sm text-brand-blue/80">
                                Saviez-vous que nous proposons également des formations en itinérance ? Si votre commune n'est pas listée, contactez-nous pour organiser une session locale.
                            </p>
                        </div>
                    </div>

                    {/* Region Details Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 space-y-8 sticky top-24">
                            <div>
                                <span className="text-xs font-black uppercase tracking-widest text-brand-blue mb-2 block">Détails de la région</span>
                                <h2 className="text-3xl font-extrabold text-brand-grey-dark">{selectedRegion.name}</h2>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <div className="h-12 w-12 bg-gray-50 rounded-xl flex items-center justify-center text-brand-blue">
                                        <Building2 className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-gray-400">Chef-lieu</span>
                                        <span className="font-bold">{selectedRegion.city}</span>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4">
                                    <div className="h-12 w-12 bg-gray-50 rounded-xl flex items-center justify-center text-brand-blue">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <span className="block text-sm text-gray-400">Formations actives</span>
                                        <span className="font-bold">{selectedRegion.formationsCount} sessions</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-gray-100">
                                <h3 className="font-bold mb-4 text-brand-grey-dark">Domaines en forte demande :</h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">Agriculture</span>
                                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">Artisanat</span>
                                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">Commerce</span>
                                </div>
                            </div>

                            <Link
                                href={`/formations?region=${selectedRegion.name}`}
                                className="w-full py-4 bg-brand-blue text-white font-bold rounded-xl hover:bg-brand-blue-dark shadow-lg shadow-brand-blue/20 transition flex items-center justify-center group"
                            >
                                Voir les formations à {selectedRegion.city}
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
