import { Target, Users, Award, TrendingUp, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    const stats = [
        { value: "500+", label: "Formations Disponibles", icon: Award },
        { value: "10,000+", label: "Étudiants Formés", icon: Users },
        { value: "50+", label: "Organismes Partenaires", icon: TrendingUp },
        { value: "13", label: "Régions Couvertes", icon: Target },
    ];

    const values = [
        {
            title: "Excellence",
            description: "Nous sélectionnons rigoureusement nos partenaires pour garantir des formations de qualité supérieure."
        },
        {
            title: "Accessibilité",
            description: "Rendre la formation professionnelle accessible à tous les Burkinabè, partout au pays."
        },
        {
            title: "Innovation",
            description: "Utiliser la technologie pour simplifier l'accès à l'éducation et à la formation."
        },
        {
            title: "Transparence",
            description: "Des informations claires, des prix justes, et un accompagnement honnête."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-4 max-w-6xl">
                {/* Hero Section */}
                <div className="mb-20 text-center">
                    <h1 className="text-6xl font-black text-[#1a2b4b] uppercase tracking-tighter leading-none mb-8">
                        À PROPOS DE <span className="text-[#f59e0b]">PFB</span>
                    </h1>
                    <p className="text-gray-600 text-base font-bold max-w-3xl mx-auto leading-relaxed">
                        La Plateforme Formation Burkina (PFB) est la première plateforme digitale dédiée à la formation professionnelle au Burkina Faso. Notre mission est de connecter les apprenants avec les meilleures opportunités de formation à travers tout le pays.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white border border-gray-200 p-8 text-center shadow-sm hover:shadow-md transition">
                            <div className="h-12 w-12 bg-[#f59e0b] flex items-center justify-center mx-auto mb-6">
                                <stat.icon className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="text-3xl font-black text-[#1a2b4b] mb-2">{stat.value}</h3>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Mission */}
                <div className="bg-[#1a2b4b] text-white p-16 mb-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-black uppercase tracking-tighter mb-8 text-[#f59e0b]">Notre Mission</h2>
                        <p className="text-lg font-bold leading-relaxed mb-6">
                            Démocratiser l'accès à la formation professionnelle en offrant une plateforme centralisée, transparente et facile d'utilisation pour tous les Burkinabè désireux de développer leurs compétences.
                        </p>
                        <p className="text-base text-gray-300 font-bold leading-relaxed">
                            Nous croyons que chaque personne mérite l'opportunité d'apprendre, de grandir et de réussir professionnellement, peu importe sa localisation ou son parcours.
                        </p>
                    </div>
                </div>

                {/* Values */}
                <div className="mb-20">
                    <h2 className="text-3xl font-black text-[#1a2b4b] uppercase tracking-tighter text-center mb-12">
                        Nos Valeurs
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white border border-gray-200 p-8 shadow-sm">
                                <div className="flex items-start space-x-4">
                                    <div className="h-10 w-10 bg-[#f59e0b] flex items-center justify-center flex-shrink-0">
                                        <CheckCircle className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-[#1a2b4b] uppercase tracking-tight mb-3">{value.title}</h3>
                                        <p className="text-sm font-bold text-gray-600 leading-relaxed">{value.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How It Works */}
                <div className="bg-white border border-gray-200 p-12 mb-20">
                    <h2 className="text-3xl font-black text-[#1a2b4b] uppercase tracking-tighter text-center mb-12">
                        Comment Ça Marche ?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="h-16 w-16 bg-[#1a2b4b] text-[#f59e0b] flex items-center justify-center text-2xl font-black mx-auto mb-6">
                                1
                            </div>
                            <h3 className="text-base font-black text-[#1a2b4b] uppercase tracking-tight mb-4">Explorez</h3>
                            <p className="text-sm font-bold text-gray-600 leading-relaxed">
                                Parcourez notre catalogue de formations par région, catégorie ou domaine d'expertise.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="h-16 w-16 bg-[#1a2b4b] text-[#f59e0b] flex items-center justify-center text-2xl font-black mx-auto mb-6">
                                2
                            </div>
                            <h3 className="text-base font-black text-[#1a2b4b] uppercase tracking-tight mb-4">Inscrivez-vous</h3>
                            <p className="text-sm font-bold text-gray-600 leading-relaxed">
                                Sélectionnez la formation qui vous convient et inscrivez-vous en ligne en quelques clics.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="h-16 w-16 bg-[#1a2b4b] text-[#f59e0b] flex items-center justify-center text-2xl font-black mx-auto mb-6">
                                3
                            </div>
                            <h3 className="text-base font-black text-[#1a2b4b] uppercase tracking-tight mb-4">Formez-vous</h3>
                            <p className="text-sm font-bold text-gray-600 leading-relaxed">
                                Commencez votre formation et développez les compétences qui feront avancer votre carrière.
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center bg-gradient-to-r from-[#1a2b4b] to-[#2a3b5b] p-16">
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-6">
                        Prêt à Commencer ?
                    </h2>
                    <p className="text-gray-300 text-sm font-bold mb-10 max-w-2xl mx-auto">
                        Rejoignez des milliers de Burkinabè qui ont déjà transformé leur carrière grâce à nos formations.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/formations" className="btn-primary bg-[#f59e0b] border-[#f59e0b] text-[#1a2b4b]">
                            VOIR LES FORMATIONS
                        </Link>
                        <Link href="/contact" className="btn-secondary bg-white border-white text-[#1a2b4b]">
                            NOUS CONTACTER
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
