import AdminSidebar from "@/components/AdminSidebar";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    // SÉCURITÉ STRICTE : Seul l'ADMIN peut entrer
    if (!session || session.user.role !== "ADMIN") {
        redirect("/login?error=UnauthorizedAdmin");
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            <AdminSidebar />
            <main className="pl-72 pt-0 pb-20">
                {/* Header Top Bar Dashboard */}
                <div className="bg-white border-b border-gray-200 px-12 py-8 flex justify-between items-center sticky top-0 z-10">
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Administration</p>
                        <h2 className="text-xl font-black text-[#1a2b4b] uppercase tracking-tighter">Tableau de Bord</h2>
                    </div>
                    <div className="flex items-center space-x-6">
                        <div className="text-right">
                            <p className="text-[11px] font-black text-[#1a2b4b] uppercase">{session.user?.name}</p>
                            <span className="text-[9px] font-black text-green-600 uppercase tracking-widest bg-green-50 px-2 py-0.5 border border-green-100 italic">Accès Administrateur</span>
                        </div>
                        <div className="h-10 w-10 bg-[#1a2b4b] flex items-center justify-center text-white font-black">
                            {session.user?.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </div>

                <div className="px-12 py-12">
                    {children}
                </div>
            </main>
        </div>
    );
}
