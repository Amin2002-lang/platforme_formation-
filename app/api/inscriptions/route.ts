import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { sendInscriptionConfirmationEmail } from "@/lib/email";

// Liste des inscriptions (Admin voit tout, User voit les siennes)
export async function GET(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
        }

        let where = {};
        if (session.user.role !== "ADMIN") {
            where = { userId: parseInt(session.user.id) };
        }

        const inscriptions = await prisma.inscription.findMany({
            where,
            include: {
                user: {
                    select: { name: true, email: true, phone: true }
                },
                formation: {
                    select: { title: true, price: true, organizer: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        return NextResponse.json(inscriptions);
    } catch (error) {
        console.error('Erreur API Inscriptions:', error);
        return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
    }
}

// Nouvelle inscription après "paiement"
export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Connexion requise pour s'inscrire" }, { status: 401 });
        }

        const body = await request.json();
        const { formationId } = body;

        if (!formationId) {
            return NextResponse.json({ error: "ID formation requis" }, { status: 400 });
        }

        // Vérifier si déjà inscrit
        const existing = await prisma.inscription.findFirst({
            where: {
                userId: parseInt(session.user.id),
                formationId: parseInt(formationId)
            }
        });

        if (existing) {
            return NextResponse.json({ error: "Déjà inscrit à cette formation" }, { status: 400 });
        }

        // Récupérer les infos de la formation pour l'email
        const formation = await prisma.formation.findUnique({
            where: { id: parseInt(formationId) }
        });

        if (!formation) {
            return NextResponse.json({ error: "Formation non trouvée" }, { status: 404 });
        }

        const inscription = await prisma.inscription.create({
            data: {
                userId: parseInt(session.user.id),
                formationId: parseInt(formationId),
                status: "PAID" // Simulé comme payé pour l'instant
            }
        });

        // 🎯 ENVOI DE L'EMAIL DE CONFIRMATION
        if (process.env.RESEND_API_KEY) {
            await sendInscriptionConfirmationEmail({
                userEmail: session.user.email!,
                userName: session.user.name || "Étudiant",
                formationTitle: formation.title,
                formationOrganizer: formation.organizer,
                formationPrice: formation.price,
                formationDuration: formation.duration,
                inscriptionDate: new Date().toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })
            });
        }

        return NextResponse.json(inscription, { status: 201 });
    } catch (error) {
        console.error('Erreur inscription:', error);
        return NextResponse.json({ error: 'Erreur lors de l\'inscription' }, { status: 500 });
    }
}
