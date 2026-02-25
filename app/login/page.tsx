"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import GoogleSignInButton from "@/components/GoogleSignInButton";
import { Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const result = await signIn("credentials", {
                redirect: false,
                email: formData.email,
                password: formData.password,
            });

            if (result?.error) {
                alert(result.error);
            } else {
                router.push("/formations");
                router.refresh();
            }
        } catch (error) {
            console.error("Erreur connexion:", error);
            alert("Une erreur est survenue");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-32 px-4">
            <div className="max-w-md w-full space-y-8 bg-white p-12 border border-gray-200">
                <div className="text-center">
                    <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tighter">
                        CONNEXION
                    </h2>
                    <p className="mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        Accédez à votre espace formation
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
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                className="w-full pl-12 pr-12 py-4 border border-gray-200 rounded-none text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                                placeholder="MOT DE PASSE"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1a2b4b]"
                            >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input type="checkbox" className="h-4 w-4 border-gray-300 rounded-none text-brand-blue focus:ring-0" />
                            <label className="ml-2 text-[9px] font-black text-gray-400 uppercase tracking-widest">Se souvenir de moi</label>
                        </div>
                        <Link href="#" className="text-[9px] font-black text-[#1a2b4b] uppercase tracking-widest hover:underline">Oublié ?</Link>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin h-4 w-4" /> : "SE CONNECTER"}
                    </button>

                    <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-6">
                        PAS ENCORE DE COMPTE ?{" "}
                        <Link href="/register" className="text-[#1a2b4b] hover:underline">
                            S&apos;INSCRIRE
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
