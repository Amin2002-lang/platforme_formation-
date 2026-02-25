import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

// GET une formation par ID
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const formation = await prisma.formation.findUnique({
            where: { id: parseInt(id) }
        });

        if (!formation) {
            return NextResponse.json({ error: 'Non trouvée' }, { status: 404 });
        }

        return NextResponse.json(formation);
    } catch (error) {
        return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
    }
}

// UPDATE (Admin)
export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "ADMIN") {
            return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
        }

        const { id } = await params;
        const body = await request.json();

        // Convertir price en nombre si présent
        if (body.price) body.price = parseFloat(body.price);

        const updated = await prisma.formation.update({
            where: { id: parseInt(id) },
            data: body
        });

        return NextResponse.json(updated);
    } catch (error) {
        console.error('Erreur update API:', error);
        return NextResponse.json({ error: 'Erreur lors de la mise à jour' }, { status: 500 });
    }
}

// DELETE (Admin)
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "ADMIN") {
            return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
        }

        const { id } = await params;
        await prisma.formation.delete({
            where: { id: parseInt(id) }
        });

        return NextResponse.json({ message: "Supprimée avec succès" });
    } catch (error) {
        console.error('Erreur delete API:', error);
        return NextResponse.json({ error: 'Erreur lors de la suppression' }, { status: 500 });
    }
}
