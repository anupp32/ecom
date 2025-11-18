"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "./components/AdminLayout";
import AuthContextProvider, { useAuth } from "../../../contexts/AuthContext";
import { CircularProgress } from "@heroui/react";
import { useRouter } from "next/navigation";

const layout = ({ children }) => {
  return (
    <AuthContextProvider>
      <AdminChecking>{children}</AdminChecking>;
    </AuthContextProvider>
  );
};

export default layout;

function AdminChecking({ children }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user && !isLoading) {
      router.push("/login");
    }
  }, [user, isLoading]);

  return <AdminLayout>{children}</AdminLayout>;
}
