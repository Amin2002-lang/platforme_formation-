"use client";

import { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import FormationCard, { Formation } from "@/components/FormationCard";
import Link from "next/link";
import { CheckCircle2, Calendar, Loader2 } from "lucide-react";

export default function Home() {
  const [recentFormations, setRecentFormations] = useState<Formation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentFormations = async () => {
      try {
        const response = await fetch('/api/formations');
        const data = await response.json();
        // Les 3 dernières formations basées sur la date de création (déjà triées par l'API)
        setRecentFormations(data.slice(0, 3));
      } catch (error) {
        console.error("Erreur lors de la récupération des formations:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecentFormations();
  }, []);

  return (
    <div className="bg-white">
      <Hero />

      {/* Role Section - Clarifying the aggregator role */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-blue text-[10px] font-black uppercase tracking-[0.2em] mb-6">Plateforme d'intermédiation</div>
              <h2 className="text-4xl font-black text-[#1a2b4b] mb-8 leading-[1.1] uppercase">
                VOTRE PASSERELLE VERS LES MEILLEURES FORMATIONS
              </h2>
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                La PFB centralise et facilite l'accès aux offres de formation à travers tout le Burkina Faso. Nous ne sommes pas les formateurs, mais nous vous connectons directement avec les organismes certifiés.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-bold text-[#1a2b4b] uppercase tracking-wider">Mise en relation directe avec les centres</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-bold text-[#1a2b4b] uppercase tracking-wider">Centralisation des offres régionales</span>
                </div>
              </div>
            </div>
            <div className="bg-[#1a2b4b] p-16 rounded-none text-white border-l-8 border-[#f59e0b]">
              <h3 className="text-xl font-black mb-8 uppercase tracking-widest leading-tight">Accompagnement à l'inscription</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                Inscrivez-vous directement via notre plateforme ou entrez en contact avec les organisateurs pour toute information complémentaire sur les programmes en cours.
              </p>
              <Link href="/formations" className="inline-flex items-center text-xs font-black uppercase tracking-[0.3em] hover:text-[#f59e0b] transition-colors group">
                PARCOURIR LES OFFRES
                <span className="ml-3 group-hover:translate-x-2 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works - No circles, very flat */}
      <section className="py-32 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="mb-20">
            <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-[0.2em]">PROCESSUS D'INSCRIPTION</h2>
            <div className="h-1 w-20 bg-[#f59e0b] mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-200 bg-white">
            <div className="p-12 border-b md:border-b-0 md:border-r border-gray-200">
              <span className="text-4xl font-black text-gray-100 block mb-6">01</span>
              <h3 className="text-sm font-black text-[#1a2b4b] uppercase tracking-widest mb-4">Recherche</h3>
              <p className="text-gray-500 text-xs leading-relaxed uppercase font-bold tracking-wider">Trouvez la formation qui correspond à votre besoin dans nos rubriques.</p>
            </div>
            <div className="p-12 border-b md:border-b-0 md:border-r border-gray-200">
              <span className="text-4xl font-black text-gray-100 block mb-6">02</span>
              <h3 className="text-sm font-black text-[#1a2b4b] uppercase tracking-widest mb-4">Contact / Inscription</h3>
              <p className="text-gray-500 text-xs leading-relaxed uppercase font-bold tracking-wider">Utilisez notre plateforme pour soumettre votre candidature ou contactez l'organisateur.</p>
            </div>
            <div className="p-12">
              <span className="text-4xl font-black text-gray-100 block mb-6">03</span>
              <h3 className="text-sm font-black text-[#1a2b4b] uppercase tracking-widest mb-4">Validation</h3>
              <p className="text-gray-500 text-xs leading-relaxed uppercase font-bold tracking-wider">Finalisez les modalités avec le centre de formation et débutez votre apprentissage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Formations Listing - Dynamic from MySQL */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="mb-16 flex justify-between items-end border-b border-gray-100 pb-8">
            <div>
              <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-tight">FORMATIONS RÉCENTES</h2>
              <p className="text-gray-400 mt-2 text-[10px] font-black uppercase tracking-[0.3em]">Offres extraites en temps réel de notre base de données</p>
            </div>
            <Link href="/formations" className="btn-primary">
              TOUT LE CATALOGUE
            </Link>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Loader2 className="h-10 w-10 animate-spin mb-4 text-brand-blue" />
              <p className="text-[10px] font-black uppercase tracking-widest">Synchronisation avec MySQL...</p>
            </div>
          ) : recentFormations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {recentFormations.map((formation) => (
                <FormationCard key={formation.id} formation={formation} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-gray-50 border border-dashed border-gray-200">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Aucune formation disponible pour le moment</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials - No fancy effects, very flat */}
      <section className="py-32 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl text-center mb-20">
          <h2 className="text-2xl font-black text-[#1a2b4b] uppercase tracking-[0.2em] mb-4">RETOURS EXPÉRIENCES</h2>
          <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">Témoignages de nos utilisateurs</p>
        </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Aminata Koné", role: "Inscrite via PFB", text: "La plateforme m'a permis de trouver rapidement un centre de formation sérieux en comptabilité à Ouagadougou.", initial: "AK" },
              { name: "Idrissa Sawadogo", role: "Inscrit via PFB", text: "J'ai pu contacter l'organisateur directement grâce aux coordonnées sur le site. Très efficace.", initial: "IS" },
              { name: "Fatou Traoré", role: "Inscrite via PFB", text: "Un outil indispensable pour ne rater aucune opportunité de formation dans ma ville.", initial: "FT" }
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-12 border border-gray-200">
                <p className="text-gray-600 text-sm leading-relaxed mb-8 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center pt-8 border-t border-gray-50">
                  <div className="h-10 w-10 bg-[#1a2b4b] text-white flex items-center justify-center font-black text-sm">
                    {t.initial}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-black text-[#1a2b4b] text-[10px] uppercase tracking-widest">{t.name}</h4>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners - Flat Grayscale */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-16">CENTRES DE FORMATION RÉFÉRENCÉS</h4>
          <div className="flex flex-wrap justify-center gap-16 opacity-30 grayscale text-gray-600">
            <span className="font-black text-xl tracking-tighter">ISI-OFFICE</span>
            <span className="font-black text-xl tracking-tighter">CERPAMAD</span>
            <span className="font-black text-xl tracking-tighter">IPAG</span>
            <span className="font-black text-xl tracking-tighter">EST-CO</span>
            <span className="font-black text-xl tracking-tighter">ISGE</span>
          </div>
        </div>
      </section>

      {/* Footer Info - Removed icons & circles */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            <div className="text-center group">
              <h3 className="text-[11px] font-black mb-6 text-[#1a2b4b] uppercase tracking-[0.3em] border-b border-gray-100 pb-4 inline-block">Vérification</h3>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-loose">Nous vérifions le sérieux de chaque organisme de formation référencé.</p>
            </div>
            <div className="text-center group">
              <h3 className="text-[11px] font-black mb-6 text-[#1a2b4b] uppercase tracking-[0.3em] border-b border-gray-100 pb-4 inline-block">Gratuité</h3>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-loose">L'accès aux offres sur notre plateforme est entièrement gratuit pour les jeunes.</p>
            </div>
            <div className="text-center group">
              <h3 className="text-[11px] font-black mb-6 text-[#1a2b4b] uppercase tracking-[0.3em] border-b border-gray-100 pb-4 inline-block">Direct</h3>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-loose">Contactez les responsables directement via les fiches détaillées.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
