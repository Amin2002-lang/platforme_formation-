import Link from "next/link";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1a2b4b] text-white pt-16 pb-8 border-t-4 border-[#f59e0b]">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Logo Section */}
                    <div className="col-span-1 md:col-span-2">
                        <img
                            src="/images/logo-pfb.png"
                            alt="PFB Logo"
                            className="h-16 w-auto mb-6 "
                        />
                        <p className="text-sm text-gray-300 leading-relaxed max-w-md">
                            La Plateforme Formation Burkina œuvre pour le renforcement des capacités professionnelles et l'employabilité des jeunes burkinabè.
                        </p>
                    </div>

                    {/* Links Section */}
                    <div>
                        <h3 className="text-xs font-black mb-6 uppercase tracking-[0.2em]">Plateforme</h3>
                        <div className="space-y-4">
                            <Link href="/formations" className="block text-xs text-gray-400 hover:text-[#f59e0b] transition-colors uppercase font-bold tracking-widest">Voir les Formations</Link>
                            <Link href="/about" className="block text-xs text-gray-400 hover:text-[#f59e0b] transition-colors uppercase font-bold tracking-widest">À Propos de PFB</Link>
                            <Link href="/contact" className="block text-xs text-gray-400 hover:text-[#f59e0b] transition-colors uppercase font-bold tracking-widest">Contactez-nous</Link>
                            <Link href="/profile" className="block text-xs text-gray-400 hover:text-[#f59e0b] transition-colors uppercase font-bold tracking-widest">Mon Espace Élève</Link>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xs font-black mb-6 uppercase tracking-[0.2em]">Support</h3>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <MapPin className="h-4 w-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                                <p className="text-xs text-gray-300">Ouagadougou, Burkina Faso</p>
                            </div>
                            <div className="flex items-start space-x-3">
                                <Phone className="h-4 w-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                                <p className="text-xs text-gray-300">+226 25 12 34 56</p>
                            </div>
                            <div className="flex items-start space-x-3">
                                <Mail className="h-4 w-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                                <p className="text-xs text-gray-300">contact@pfb.bf</p>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-xs font-black mb-6 uppercase tracking-[0.2em]">Suivez-nous</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="h-10 w-10 border border-white/20 flex items-center justify-center hover:bg-[#fbc02d] hover:border-[#fbc02d] transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="h-10 w-10 border border-white/20 flex items-center justify-center hover:bg-[#fbc02d] hover:border-[#fbc02d] transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="h-10 w-10 border border-white/20 flex items-center justify-center hover:bg-[#fbc02d] hover:border-[#fbc02d] transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-white/10 text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-widest">
                        © {new Date().getFullYear()} Plateforme Formation Burkina - Tous droits réservés
                    </p>
                </div>
            </div>
        </footer>
    );
}
