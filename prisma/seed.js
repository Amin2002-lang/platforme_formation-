const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const formations = [
    {
        title: "Marketing Digital",
        description: "Maîtrisez les stratégies et outils du marketing en ligne. Ce programme complet vous permettra de comprendre les fondamentaux du marketing digital.",
        image: "/images/cosmetic.jpg",
        region: "Ouagadougou",
        category: "Informatique & IT",
        price: 45000,
        duration: "4 semaines",
        organizer: "Digital Academy Burkina",
        phone: "+226 25 30 XX XX",
        email: "contact@digital-academy.bf"
    },
    {
        title: "Herboristerie & Plantes",
        description: "Formation complète en phytothérapie traditionnelle. Apprenez à identifier, cultiver et utiliser les plantes médicinales locales.",
        image: "/images/agri.jpg",
        region: "Koudougou",
        category: "Artisanat",
        price: 60000,
        duration: "6 mois",
        organizer: "Centre Nature & Vie",
        phone: "+226 25 44 XX XX",
        email: "nature@koudougou.bf"
    },
    {
        title: "Comptabilité Gestion",
        description: "Maîtrise de la gestion financière d'entreprise. Devenez comptable professionnel et gérez efficacement les finances.",
        image: "/images/compta.jpg",
        region: "Fada N'Gourma",
        category: "Gestion & Finance",
        price: 50000,
        duration: "3 semaines",
        organizer: "Fada Business School",
        phone: "+226 24 77 XX XX",
        email: "fbs@fada.bf"
    }
    // ... On peut en ajouter plus tard via l'Admin
];

async function main() {
    console.log('🌱 Début du peuplement...');
    await prisma.formation.deleteMany();
    for (const f of formations) {
        await prisma.formation.create({ data: f });
    }
    console.log('✅ Base de données peuplée avec succès !');
}

main().catch(e => console.error(e)).finally(() => prisma.$disconnect());
