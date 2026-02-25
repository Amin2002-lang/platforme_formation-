const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function promote() {
    try {
        const email = "salou@gmail.com";
        const user = await prisma.user.update({
            where: { email },
            data: { role: "ADMIN" }
        });
        console.log(`Utilisateur ${email} promu au rang ADMIN avec succès !`);
    } catch (error) {
        console.error("Erreur lors de la promotion:", error);
    } finally {
        await prisma.$disconnect();
    }
}

promote();
