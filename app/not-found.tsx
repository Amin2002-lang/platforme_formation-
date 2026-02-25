import Link from "next/link";
import { Ghost, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="max-w-md w-full text-center">
                <div className="mb-8 flex justify-center">
                    <div className="h-24 w-24 bg-[#1a2b4b] flex items-center justify-center rounded-full shadow-xl animate-bounce">
                        <Ghost className="h-12 w-12 text-[#f59e0b]" />
                    </div>
                </div>

                <h1 className="text-8xl font-black text-[#1a2b4b] tracking-tighter mb-4">404</h1>
                <h2 className="text-xl font-black text-gray-400 uppercase tracking-[0.3em] mb-8">Page Introuvable</h2>

                <p className="text-gray-500 font-bold mb-12 leading-relaxed">
                    Désolé, la page que vous recherchez semble avoir disparu dans les méandres du web burkinabè.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/"
                        className="btn-primary bg-[#1a2b4b] border-[#1a2b4b] py-4 px-8 flex items-center justify-center space-x-3 group"
                    >
                        <Home className="h-4 w-4" />
                        <span>RETOUR À L'ACCUEIL</span>
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="btn-secondary border-gray-200 py-4 px-8 flex items-center justify-center space-x-3 hover:bg-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>PAGE PRÉCÉDENTE</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
