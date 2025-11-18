"use client";

import { CircularProgress } from "@heroui/react";
import { useAuth } from "../../../contexts/AuthContext";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Link from "next/link";

export default function Layout({ children }) {
  return (
    <main>
      <Header />
      <UserChecking>
        <section>{children}</section>
      </UserChecking>
      <Footer />
    </main>
  );
}

function UserChecking({ children }) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="h-screen w-full flex justify-center items-center">
        <CircularProgress />
      </div>
    );
  }
  if (!user) {
    return (
      <div className="h-screen w-full flex flex-col gap-3 justify-center items-center">
        <h1 className="text-sm text-gray-400">You're not Logged in!</h1>
        <Link href={"/login"}>
          <button className="bg-[#007bff] text-white px-4 py-2 rounded-xl">
            Login
          </button>
        </Link>
      </div>
    );
  }
  return <>{children}</>;
}
