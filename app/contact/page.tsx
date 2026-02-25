"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulation d'envoi (vous pouvez intégrer Resend ici aussi)
        await new Promise(r => setTimeout(r, 2000));

        setSuccess(true);
        setLoading(false);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

        setTimeout(() => setSuccess(false), 5000);
    };

    return (
        <div className="bg-gray-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Header */}
                <div className="mb-16 text-center">
                    <h1 className="text-5xl font-black text-[#1a2b4b] uppercase tracking-tighter leading-none mb-6">
                        CONTACTEZ-NOUS
                    </h1>
                    <p className="text-gray-400 text-[11px] font-bold uppercase tracking-[0.3em] max-w-2xl mx-auto">
                        Une question ? Un projet de formation ? Notre équipe est à votre écoute
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-white border border-gray-200 p-8 shadow-sm">
                            <div className="h-12 w-12 bg-[#1a2b4b] flex items-center justify-center mb-6">
                                <Mail className="h-6 w-6 text-[#f59e0b]" />
                            </div>
                            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3">Email</h3>
                            <a href="mailto:contact@pfb.bf" className="text-base font-black text-[#1a2b4b] hover:text-brand-blue transition">
                                contact@pfb.bf
                            </a>
                        </div>

                        <div className="bg-white border border-gray-200 p-8 shadow-sm">
                            <div className="h-12 w-12 bg-[#1a2b4b] flex items-center justify-center mb-6">
                                <Phone className="h-6 w-6 text-[#f59e0b]" />
                            </div>
                            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3">Téléphone</h3>
                            <a href="tel:+22625123456" className="text-base font-black text-[#1a2b4b] hover:text-brand-blue transition">
                                +226 25 12 34 56
                            </a>
                        </div>

                        <div className="bg-white border border-gray-200 p-8 shadow-sm">
                            <div className="h-12 w-12 bg-[#1a2b4b] flex items-center justify-center mb-6">
                                <MapPin className="h-6 w-6 text-[#f59e0b]" />
                            </div>
                            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3">Adresse</h3>
                            <p className="text-sm font-bold text-[#1a2b4b] leading-relaxed">
                                Avenue Kwame N'Krumah<br />
                                Ouagadougou, Burkina Faso
                            </p>
                        </div>

                        <div className="bg-[#1a2b4b] p-8 text-white">
                            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] mb-4 text-[#f59e0b]">Horaires</h3>
                            <div className="space-y-2 text-sm font-bold">
                                <p>Lundi - Vendredi : 8h - 17h</p>
                                <p>Samedi : 9h - 13h</p>
                                <p className="text-gray-400">Dimanche : Fermé</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white border border-gray-200 p-10 shadow-sm">
                            <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tighter mb-8 pb-6 border-b border-gray-50">
                                ENVOYEZ-NOUS UN MESSAGE
                            </h2>

                            {success && (
                                <div className="mb-8 bg-green-50 border border-green-200 p-6 flex items-center space-x-4">
                                    <CheckCircle className="h-6 w-6 text-green-600" />
                                    <div>
                                        <p className="text-[11px] font-black text-green-900 uppercase tracking-widest">Message Envoyé !</p>
                                        <p className="text-[10px] font-bold text-green-700 mt-1">Nous vous répondrons dans les 24h</p>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Nom Complet *</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full p-4 border border-gray-200 bg-gray-50 text-[11px] font-bold uppercase tracking-wider focus:outline-none focus:border-brand-blue"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email *</label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full p-4 border border-gray-200 bg-gray-50 text-[11px] font-bold tracking-wider focus:outline-none focus:border-brand-blue"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Téléphone</label>
                                        <input
                                            type="tel"
                                            className="w-full p-4 border border-gray-200 bg-gray-50 text-[11px] font-bold tracking-wider focus:outline-none focus:border-brand-blue"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sujet *</label>
                                        <select
                                            required
                                            className="w-full p-4 border border-gray-200 bg-gray-50 text-[11px] font-bold uppercase tracking-wider focus:outline-none focus:border-brand-blue"
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        >
                                            <option value="">Sélectionnez un sujet</option>
                                            <option value="info">Demande d'information</option>
                                            <option value="formation">Question sur une formation</option>
                                            <option value="partenariat">Partenariat</option>
                                            <option value="autre">Autre</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Message *</label>
                                    <textarea
                                        required
                                        rows={8}
                                        className="w-full p-4 border border-gray-200 bg-gray-50 text-[11px] font-bold tracking-wider focus:outline-none focus:border-brand-blue resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full btn-primary bg-[#1a2b4b] border-[#1a2b4b] py-6 flex items-center justify-center space-x-4"
                                >
                                    {loading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        <>
                                            <Send className="h-5 w-5" />
                                            <span>ENVOYER LE MESSAGE</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
