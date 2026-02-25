"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { ShieldCheck, Smartphone, CheckCircle, Loader2, ArrowLeft, CreditCard, ChevronRight } from "lucide-react";
import { Formation } from "@/components/FormationCard";
import Link from "next/link";

function CheckoutContent() {
    const searchParams = useSearchParams();
    const id = searchParams.get("id");
    const [formation, setFormation] = useState<Formation | null>(null);
    const [loading, setLoading] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState<"orange" | "moov" | null>(null);
    const [step, setStep] = useState(1);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (id) {
            fetch(`/api/formations/${id}`)
                .then(res => res.json())
                .then(data => {
                    setFormation(data);
                    setLoading(false);
                });
        }
    }, [id]);

    const handleConfirm = async () => {
        setStep(2);
        // On simule l'attente du réseau (USSD)
        await new Promise(r => setTimeout(r, 4000));

        try {
            const res = await fetch("/api/inscriptions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ formationId: id })
            });

            if (res.ok) {
                setIsSuccess(true);
            } else {
                const err = await res.json();
                alert(err.error || "Une erreur est survenue");
                setStep(1);
            }
        } catch (error) {
            alert("Erreur de connexion");
            setStep(1);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-32">
                <Loader2 className="h-10 w-10 animate-spin text-brand-blue" />
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fcfcfc] pt-32">
                <div className="max-w-md w-full bg-white border border-gray-200 p-12 text-center shadow-xl">
                    <div className="h-20 w-20 bg-green-50 text-green-600 flex items-center justify-center rounded-full mx-auto mb-8">
                        <CheckCircle className="h-10 w-10" />
                    </div>
                    <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tighter mb-4">INSCRIPTION RÉUSSIE !</h2>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-10">Votre paiement a été validé avec succès</p>
                    <Link href="/profile" className="btn-primary w-full block bg-[#1a2b4b] border-[#1a2b4b] py-4 text-white">
                        VOIR MES FORMATIONS
                    </Link>
                </div>
            </div>
        );
    }

    if (!formation) return <div className="pt-40 text-center font-black uppercase text-red-600">Formation non trouvée</div>;

    return (
        <div className="bg-[#fcfcfc] min-h-screen pt-40 pb-40">
            <div className="container mx-auto px-4 max-w-6xl">

                {/* Section Header */}
                <div className="mb-12">
                    <Link href={`/formations/${id}`} className="inline-flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-brand-blue transition mb-8">
                        <ArrowLeft className="h-3 w-3 mr-2" /> Retour à la fiche
                    </Link>
                    <h1 className="text-4xl font-black text-[#1a2b4b] uppercase tracking-tighter leading-none mb-4">INSCRIPTION SÉCURISÉE</h1>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em]">Finalisez votre achat en quelques étapes</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

                    {/* Colonne GAUCHE : Formulaire & Paiement */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* Étape 1 : Méthodes de Paiement */}
                        <div className="bg-white border border-gray-200 p-10 shadow-sm transition-all hover:shadow-md">
                            <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-50">
                                <h3 className="text-[11px] font-black text-[#1a2b4b] uppercase tracking-[0.3em]">01. MODE DE PAIEMENT</h3>
                                <div className="flex space-x-2">
                                    <div className={`h-2 w-2 rounded-full ${paymentMethod ? 'bg-green-500' : 'bg-gray-200'}`} />
                                    <div className={`h-2 w-2 rounded-full ${step === 2 ? 'bg-green-500' : 'bg-gray-200'}`} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <button
                                    onClick={() => setPaymentMethod("orange")}
                                    className={`relative p-8 border-2 text-center transition-all ${paymentMethod === "orange" ? "border-[#ff6600] bg-[#ff6600]/5" : "border-gray-100 hover:border-gray-300"}`}
                                >
                                    {paymentMethod === "orange" && <CheckCircle className="absolute top-4 right-4 h-4 w-4 text-[#ff6600]" />}
                                    <div className="w-16 h-16 bg-[#ff6600] text-white flex items-center justify-center font-black mx-auto mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform">OM</div>
                                    <span className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.2em]">Orange Money</span>
                                    <p className="text-[9px] font-bold text-gray-400 mt-2 uppercase tracking-widest">Burkina Faso</p>
                                </button>

                                <button
                                    onClick={() => setPaymentMethod("moov")}
                                    className={`relative p-8 border-2 text-center transition-all ${paymentMethod === "moov" ? "border-[#0033a0] bg-[#0033a0]/5" : "border-gray-100 hover:border-gray-300"}`}
                                >
                                    {paymentMethod === "moov" && <CheckCircle className="absolute top-4 right-4 h-4 w-4 text-[#0033a0]" />}
                                    <div className="w-16 h-16 bg-[#0033a0] text-white flex items-center justify-center font-black mx-auto mb-6 shadow-lg -rotate-3 group-hover:rotate-0 transition-transform">MOOV</div>
                                    <span className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.2em]">Moov Money</span>
                                    <p className="text-[9px] font-bold text-gray-400 mt-2 uppercase tracking-widest">Burkina Faso</p>
                                </button>
                            </div>
                        </div>

                        {/* Étape 2 : Confirmation Action */}
                        {paymentMethod && step === 1 && (
                            <div className="bg-white border border-gray-200 p-10 shadow-sm animate-in fade-in slide-in-from-top-4">
                                <h3 className="text-[11px] font-black text-[#1a2b4b] uppercase tracking-[0.3em] mb-10 pb-6 border-b border-gray-50">02. VALIDATION</h3>
                                <div className="space-y-8">
                                    <p className="text-gray-500 text-xs leading-loose font-bold uppercase tracking-widest">
                                        Une demande de confirmation sera envoyée sur le numéro lié à votre compte <span className="text-[#1a2b4b] font-black">{paymentMethod.toUpperCase()} MONEY</span>. Assurez-vous d'avoir votre téléphone à portée de main.
                                    </p>
                                    <button
                                        onClick={handleConfirm}
                                        className="w-full btn-primary bg-[#1a2b4b] border-[#1a2b4b] py-6 text-white flex items-center justify-center group"
                                    >
                                        INITIALISER LE PAIEMENT
                                        <ChevronRight className="h-4 w-4 ml-3 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Étape 3 : Simulateur USSD */}
                        {step === 2 && (
                            <div className="bg-[#1a2b4b] text-white p-12 shadow-2xl animate-in zoom-in-95 duration-500">
                                <div className="flex items-center space-x-6 mb-10">
                                    <div className="h-16 w-16 bg-white/10 flex items-center justify-center">
                                        <Smartphone className="h-8 w-8 text-[#f59e0b] animate-pulse" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-black uppercase tracking-widest">Action Requise</h2>
                                        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Transaction en cours...</p>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                                        <p className="text-sm font-bold leading-relaxed">
                                            Veuillez saisir votre code secret sur le menu qui vient d'apparaître sur votre téléphone pour autoriser le débit de <span className="text-[#f59e0b]">{Number(formation.price).toLocaleString()} FCFA</span>.
                                        </p>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="h-1.5 w-1.5 rounded-full bg-[#f59e0b] animate-ping" />
                                        <span className="text-[10px] font-black text-[#f59e0b] uppercase tracking-[0.3em]">Communication avec l'opérateur...</span>
                                    </div>
                                    <button onClick={() => setStep(1)} className="text-[9px] font-black text-gray-500 uppercase tracking-widest hover:text-white transition underline">
                                        Annuler la transaction
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Colonne DROITE : RécapFacture */}
                    <div className="lg:col-span-5">
                        <div className="bg-white border-2 border-[#1a2b4b] p-0 shadow-2xl sticky top-40 overflow-hidden">
                            <div className="bg-[#1a2b4b] text-white p-8">
                                <h3 className="text-[11px] font-black uppercase tracking-[0.4em]">RÉSUMÉ DE COMMANDE</h3>
                            </div>

                            <div className="p-10 space-y-10">
                                {/* Produit */}
                                <div className="flex items-start justify-between gap-6 pb-8 border-b border-gray-100">
                                    <div className="space-y-2">
                                        <p className="text-[14px] font-black text-[#1a2b4b] uppercase tracking-tight leading-tight">{formation.title}</p>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{formation.organizer}</p>
                                        <div className="flex items-center text-[9px] font-black text-brand-blue uppercase tracking-widest mt-4">
                                            <ShieldCheck className="h-3 w-3 mr-2" /> Certifié PFB
                                        </div>
                                    </div>
                                    <div className="w-20 h-20 bg-gray-50 border border-gray-100 flex-shrink-0">
                                        <img src={formation.image} alt={formation.title} className="w-full h-full object-cover grayscale opacity-80" />
                                    </div>
                                </div>

                                {/* Calcul */}
                                <div className="space-y-4">
                                    <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                                        <span>Prix Formation</span>
                                        <span className="text-[#1a2b4b]">{Number(formation.price).toLocaleString()} FCFA</span>
                                    </div>
                                    <div className="flex justify-between text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                                        <span>Taxe & Plateforme</span>
                                        <span className="text-green-600">INCLUS (0 FCFA)</span>
                                    </div>
                                </div>

                                {/* Total */}
                                <div className="pt-8 border-t-2 border-dashed border-gray-200">
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.3em]">TOTAL NET</span>
                                        <div className="text-right">
                                            <span className="text-3xl font-black text-[#1a2b4b] block">{Number(formation.price).toLocaleString()} FCFA</span>
                                            <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">Payable immédiatement</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Sécurité */}
                                <div className="bg-gray-50 p-6 space-y-4">
                                    <div className="flex items-center text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                        <CreditCard className="h-4 w-4 mr-3 opacity-50 text-[#1a2b4b]" />
                                        API Sécurisée Orange/Moov
                                    </div>
                                    <div className="flex items-center text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                        <CheckCircle className="h-4 w-4 mr-3 opacity-50 text-[#1a2b4b]" />
                                        Confirmation par E-mail
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-32"><Loader2 className="h-10 w-10 animate-spin text-brand-blue" /></div>}>
            <CheckoutContent />
        </Suspense>
    );
}
