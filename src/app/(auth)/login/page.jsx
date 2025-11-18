"use client";

import { Button } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";
import toast from "react-hot-toast";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../../../lib/firestore/firebase";
import { useState, useEffect } from "react";
import { useAuth } from "../../../../contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function Page() {
  const { user, isLoading } = useAuth(); // Now properly within provider
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.push("/account");
    }
  }, [user, isLoading, router]);

  return (
    <main className="w-full flex justify-center items-center bg-gray-200 md:p-25 p-10 min-h-screen">
      <section className="flex flex-col gap-3">
        {/* logo */}
        <div className="flex justify-center">
          <img className="h-18" src="images/logo.png" alt="" />
        </div>

        {/* login section */}
        <div className="flex flex-col gap-3 bg-white md:p-10 p-5 rounded-xl md:min-w-[400px] w-full">
          <h1 className="font-bold text-lg">Login with Email</h1>
          <form className="flex flex-col gap-3">
            <input
              className="px-2 py-1 rounded-lg border border-gray-300 focus:outline-none w-full"
              placeholder="Enter your Email"
              type="email"
              name="user-email"
              id="user-email"
            />
            <input
              className="px-2 py-1 rounded-lg border border-gray-300 focus:outline-none w-full"
              placeholder="Enter Password"
              type="password"
              name="user-password"
              id="user-password"
            />
            <Button className="bg-[#007BFF] text-white">Log In</Button>
          </form>
          <div>
            <Link href={"/forget-password"}>
              <button className="text-sm w-full text-blue-600">
                Forgot Password?
              </button>
            </Link>
          </div>

          <hr className="text-gray-300" />

          <SignInWithGoogle />

          <Link href={"/signup"}>
            <Button className="w-full bg-green-700 text-white">
              Create an account
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}

function SignInWithGoogle() {
  const [loading, setLoading] = useState(false);
  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error) {
      toast.error(error?.message);
    }
    setLoading(false);
  };

  return (
    <Button
      onClick={handleLogin}
      isLoading={loading}
      isDisabled={loading}
      className="flex items-center gap-2"
      variant="bordered"
      color="primary"
    >
      <FcGoogle className="w-5 h-5" />
      Sign in with Google
    </Button>
  );
}
