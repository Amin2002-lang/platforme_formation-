import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

// GET les favoris d'un utilisateur
export async function GET(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
        }

        const favorites = await prisma.favorite.findMany({
            where: { userId: parseInt(session.user.id) },
            include: {
                formation: true
            }
        });

        return NextResponse.json(favorites);
    } catch (error) {
        console.error('Erreur API Favoris:', error);
        return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
    }
}

// POST ajouter un favori
export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
        }

        const body = await request.json();
        const { formationId } = body;

        if (!formationId) {
            return NextResponse.json({ error: "ID formation requis" }, { status: 400 });
        }

        // Vérifier si déjà en favori
        const existing = await prisma.favorite.findFirst({
            where: {
                userId: parseInt(session.user.id),
                formationId: parseInt(formationId)
            }
        });

        if (existing) {
            return NextResponse.json({ error: "Déjà en favoris" }, { status: 400 });
        }

        const favorite = await prisma.favorite.create({
            data: {
                userId: parseInt(session.user.id),
                formationId: parseInt(formationId)
            }
        });

        return NextResponse.json(favorite, { status: 201 });
    } catch (error) {
        console.error('Erreur ajout favori:', error);
        return NextResponse.json({ error: 'Erreur lors de l\'ajout' }, { status: 500 });
    }
}

// DELETE retirer un favori
export async function DELETE(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const formationId = searchParams.get('formationId');

        if (!formationId) {
            return NextResponse.json({ error: "ID formation requis" }, { status: 400 });
        }

        await prisma.favorite.deleteMany({
            where: {
                userId: parseInt(session.user.id),
                formationId: parseInt(formationId)
            }
        });

        return NextResponse.json({ message: "Retiré des favoris" });
    } catch (error) {
        console.error('Erreur suppression favori:', error);
        return NextResponse.json({ error: 'Erreur lors de la suppression' }, { status: 500 });
    }
}
