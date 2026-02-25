"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
    {
        id: 1,
        title: "DÉCOUVREZ LES FORMATIONS AU BURKINA FASO",
        subtitle: "La plateforme de référence pour identifier les programmes certifiés et entrer en contact avec les organismes de formation.",
        image: "/images/agri.jpg",
    },
    {
        id: 2,
        title: "BOOSTEZ VOTRE CARRIÈRE PROFESSIONNELLE",
        subtitle: "Accédez à une sélection rigoureuse d'offres de formation dans l'industrie, le tertiaire et l'artisanat.",
        image: "/images/hero-3.jpg",
    },
    {
        id: 3,
        title: "VOTRE AVENIR SE CONSTRUIT AUJOURD'HUI",
        subtitle: "Inscrivez-vous directement ou contactez les responsables via nos fiches détaillées.",
        image: "/images/hero-africa-3.jpg",
    }
];

export default function Hero() {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 8000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-[550px] md:h-[650px] w-full overflow-hidden bg-[#0a192f]">
            {/* Slide Container */}
            <div className="absolute inset-0">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0 invisible"
                            }`}
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat grayscale-[20%]"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            <div className="absolute inset-0 bg-[#0a192f]/60"></div>
                        </div>

                        {/* Content */}
                        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
                            <div className="max-w-4xl border-l-[6px] border-[#f59e0b] pl-10 md:pl-16">
                                <h1 className="text-4xl md:text-7xl font-black text-white mb-8 leading-[1.05] tracking-tight uppercase">
                                    {slide.title}
                                </h1>
                                <p className="text-xl md:text-2xl text-gray-200 mb-12 font-medium max-w-2xl leading-relaxed">
                                    {slide.subtitle}
                                </p>
                                <Link
                                    href="/formations"
                                    className="btn-primary inline-block"
                                >
                                    Consulter le catalogue
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Controls - Simple & Boxy */}
            <div className="absolute bottom-0 right-0 z-20 flex">
                <button
                    onClick={prevSlide}
                    className="p-8 bg-white/5 text-white hover:bg-white/10 transition border-l border-t border-white/10"
                >
                    <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                    onClick={nextSlide}
                    className="p-8 bg-[#f59e0b] text-white hover:bg-[#d97706] transition"
                >
                    <ChevronRight className="h-6 w-6" />
                </button>
            </div>

            {/* Slide Index - Discrete */}
            <div className="absolute bottom-12 left-12 z-20 text-white font-black text-xs tracking-[0.5em] opacity-50 uppercase">
                {current + 1} / {slides.length}
            </div>
        </section>
    );
}
