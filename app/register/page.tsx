"use client";

import { useState } from "react";
import Link from "next/link";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import { Mail, Lock, User, Phone, Loader2 } from "lucide-react";

export default function RegisterPage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Logique d'inscription via API (que nous créerons juste après)
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                body: JSON.stringify(formData),
                headers: { "Content-Type": "application/json" }
            });

            if (res.ok) {
                window.location.href = "/login";
            } else {
                const data = await res.json();
                alert(data.error || "Erreur lors de l'inscription");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-32 px-4">
            <div className="max-w-md w-full space-y-8 bg-white p-12 border border-gray-200">
                <div className="text-center">
                    <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tighter">
                        CRÉER UN COMPTE
                    </h2>
                    <p className="mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Rejoignez la plateforme de référence au Burkina
                    </p>
                </div>

                <GoogleSignInButton />

                <div className="relative flex items-center justify-center my-8">
                    <div className="w-full border-t border-gray-200"></div>
                    <span className="absolute bg-white px-4 text-[9px] font-black text-gray-300 uppercase tracking-[0.3em]">
                        OU VIA EMAIL
                    </span>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                required
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-none text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                placeholder="NOM ET PRÉNOMS"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="email"
                                required
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-none text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                placeholder="ADRESSE EMAIL"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="tel"
                                required
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-none text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                placeholder="NUMÉRO DE TÉLÉPHONE"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="password"
                                required
                                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-none text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                placeholder="MOT DE PASSE"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin h-4 w-4" /> : "S'INSCRIRE MAINTENANT"}
                    </button>

                    <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-6">
                        DÉJÀ UN COMPTE ?{" "}
                        <Link href="/login" className="text-[#1a2b4b] hover:underline">
                            SE CONNECTER
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
