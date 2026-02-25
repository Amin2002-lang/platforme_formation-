"use client";

import { signIn } from "next-auth/react";

export default function GoogleSignInButton() {
    return (
        <button
            onClick={() => signIn("google", { callbackUrl: "/formations" })}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white border-2 border-gray-200 text-[#1a2b4b] font-black text-[11px] uppercase tracking-[0.3em] hover:bg-gray-50 transition-colors"
        >
            <img
                src="https://authjs.dev/img/providers/google.svg"
                alt="Google logo"
                className="h-4 w-4"
            />
            Continuer avec Google
        </button>
    );
}
