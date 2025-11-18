"use client";

import { useAuth } from "../../../contexts/AuthContext";
import { useAdmin } from "../../../lib/firestore/admins/read";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function AdminButton() {
  const { user } = useAuth();
  const { data } = useAdmin({ email: user?.email });

  // If user is not admin, render nothing
  if (!data) return null;

  return (
    <Link href="/admin" title="Admin Dashboard">
      <button
        className="
          flex items-center gap-1.5 
          px-3 py-1.5 
          text-xs font-semibold uppercase 
          bg-[#ff6d4d]/10 text-black
          border border-[#ff6d4d]/20 
          rounded-full 
          hover:bg-[#ff6d4d] hover:text-white 
          transition-all duration-200
        "
      >
        <ShieldCheck size={14} strokeWidth={2.3} />
        <span>Admin</span>
      </button>
    </Link>
  );
}
