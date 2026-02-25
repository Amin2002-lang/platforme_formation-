import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

// Liste des formations avec filtres
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const region = searchParams.get('region');
        const search = searchParams.get('search');

        let where: any = {};
        if (category) where.category = category;
        if (region) where.region = region;
        if (search) {
            where.OR = [
                { title: { contains: search } },
                { description: { contains: search } }
            ];
        }

        const formations = await prisma.formation.findMany({
            where,
            orderBy: {
                createdAt: 'asc'
            }
        });

        return NextResponse.json(formations);
    } catch (error) {
        console.error('Erreur API Formations:', error);
        return NextResponse.json({ error: 'Erreur lors de la récupération' }, { status: 500 });
    }
}

// Création d'une formation (Admin uniquement)
export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "ADMIN") {
            return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
        }

        const body = await request.json();
        const { title, description, image, region, category, price, duration, organizer, phone, email } = body;

        // Validation basique
        if (!title || !description || !organizer) {
            return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
        }

        const newFormation = await prisma.formation.create({
            data: {
                title,
                description,
                image: image || "/images/placeholder.jpg",
                region,
                category,
                price: parseFloat(price) || 0,
                duration,
                organizer,
                phone,
                email,
                active: true
            }
        });

        return NextResponse.json(newFormation, { status: 201 });
    } catch (error) {
        console.error('Erreur création formation:', error);
        return NextResponse.json({ error: 'Erreur lors de la création' }, { status: 500 });
    }
}
