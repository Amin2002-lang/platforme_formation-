import Link from "next/link";
import { Clock, MapPin, ArrowRight } from "lucide-react";

export interface Formation {
    id: number;
    title: string;
    description: string;
    image: string;
    region: string;
    category: string;
    price: number;
    duration: string;
    organizer: string;
    phone: string;
    email: string;
    active: boolean;
    createdAt: Date | string;
}

export default function FormationCard({ formation }: { formation: Formation }) {
    return (
        <div className="bg-white rounded-none border border-gray-100 hover:border-brand-blue/30 transition-colors flex flex-col h-full">
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                    src={formation.image}
                    alt={formation.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-0 right-0 bg-green-600 text-white px-4 py-2 text-xs font-black uppercase tracking-widest">
                    {Number(formation.price) === 0 ? "Gratuit" : `${Number(formation.price).toLocaleString()} FCFA`}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">
                    {formation.category}
                </div>

                <h3 className="text-lg font-black text-[#1a2b4b] mb-4 uppercase tracking-tight leading-snug">
                    {formation.title}
                </h3>

                {/* Info Row */}
                <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-gray-50 mb-6">
                    <div className="flex items-center text-gray-400 text-[10px] font-black uppercase tracking-widest">
                        <MapPin className="h-3.5 w-3.5 mr-2 text-brand-blue" />
                        <span className="truncate">{formation.region}</span>
                    </div>
                    <div className="flex items-center text-gray-400 text-[10px] font-black uppercase tracking-widest">
                        <Clock className="h-3.5 w-3.5 mr-2 text-brand-blue" />
                        <span className="truncate">{formation.duration}</span>
                    </div>
                </div>

                {/* Details Button - Flat & Serious */}
                <Link
                    href={`/formations/${formation.id}`}
                    className="flex items-center justify-between w-full py-3 px-6 text-[10px] font-black uppercase tracking-[0.3em] bg-[#f59e0b] text-white hover:bg-[#d97706] transition-colors group"
                >
                    Consulter l'offre
                    <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
