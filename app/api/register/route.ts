import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    try {
        const { name, email, phone, password } = await req.json();

        if (!email) {
            console.log("Inscription échouée: Email manquant");
            return NextResponse.json({ error: "Email requis" }, { status: 400 });
        }
        if (!password) {
            console.log("Inscription échouée: Mot de passe manquant");
            return NextResponse.json({ error: "Mot de passe requis" }, { status: 400 });
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            console.log("Inscription échouée: Utilisateur déjà existant", email);
            return NextResponse.json({ error: "Cet email est déjà utilisé" }, { status: 400 });
        }

        // HACHAGE DU MOT DE PASSE (SÉCURITÉ)
        const hashedPassword = await bcrypt.hash(password, 10);

        // CRÉATION DANS MYSQL
        const user = await prisma.user.create({
            data: {
                name,
                email,
                phone,
                password: hashedPassword,
                role: "USER"
            }
        });

        console.log("Utilisateur créé avec succès:", email);
        return NextResponse.json({ message: "Utilisateur créé avec succès", userId: user.id }, { status: 201 });
    } catch (error) {
        console.error("Erreur serveur lors de l'inscription:", error);
        return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
    }
}
