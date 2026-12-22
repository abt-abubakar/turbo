"use client";

import { useState } from "react";
import { UserRound, LogOut, ChevronsLeft, Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

import Sidebar from "./Sidebar";
import CartPanel from "@/features/cart/components/CartPanel";
import ChatPanel from "@/features/chat/components/ChatDrawer";

import { useAuth } from "@/features/auth/providers/AuthContext";
import { logoutUser } from "@/features/auth/api";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const { user, loading, refreshUser } = useAuth();

  const [accountOpen, setAccountOpen] = useState(false);

  async function handleLogout() {
    try {
      await logoutUser();
      await refreshUser();
      setAccountOpen(false);
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <header className="fixed z-40 flex h-16 w-full items-center justify-between bg-transparent px-4 text-white sm:px-8">
      {pathname === "/" ? (
        <Sidebar />
      ) : (
        <button onClick={() => router.back()} aria-label="Go back">
          <ChevronsLeft size={19} />
        </button>
      )}

      <div className="absolute left-1/2 -translate-x-1/2">
        <Link href="/">
          <img
            src="https://cdn.brandfetch.io/idDpCfN4VD/theme/light/symbol.svg?c=1dxbfHSJFAPEGdCLU4o5B"
            alt="Vercel Logo"
            className="h-6 w-6 object-contain"
          />
        </Link>
      </div>

      <div className="flex items-center gap-3 sm:gap-7">
        {pathname !== "/search" && (
          <button
            type="button"
            onClick={() => router.push("/search")}
            aria-label="Search products"
            className="flex items-center justify-center text-white transition-opacity hover:opacity-60"
          >
            <Search size={19} />
          </button>
        )}

        <ChatPanel />

        {/* Account */}
        <div className="relative">
          <button
            onClick={() => setAccountOpen((open) => !open)}
            aria-label="Account"
            aria-expanded={accountOpen}
            className="flex items-center justify-center text-white transition-opacity hover:opacity-60"
          >
            <UserRound size={19} />
          </button>

          {accountOpen && (
            <>
              <button
                aria-label="Close account menu"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setAccountOpen(false)}
              />

              <div className="absolute right-0 top-10 z-50 w-64 border border-white/10 bg-[#111] p-5 shadow-xl">
                {loading ? (
                  <p className="text-sm text-white/50">
                    Loading account...
                  </p>
                ) : user ? (
                  <>
                    <p className="text-sm font-medium">{user.name}</p>

                    <p className="mt-1 break-all text-xs text-white/50">
                      {user.email}
                    </p>

                    <div className="my-4 h-px bg-white/10" />

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 text-sm text-white/70 hover:text-white"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-medium">
                      Welcome to Vercel Store
                    </p>

                    <p className="mt-2 text-xs text-white/50">
                      Login to your account or create a new one.
                    </p>

                    <div className="mt-5 space-y-3">
                      <Link
                        href="/login"
                        onClick={() => setAccountOpen(false)}
                        className="block w-full bg-white py-3 text-center text-xs font-semibold text-black"
                      >
                        LOGIN
                      </Link>

                      <Link
                        href="/register"
                        onClick={() => setAccountOpen(false)}
                        className="block w-full border border-white/20 py-3 text-center text-xs font-semibold text-white"
                      >
                        CREATE ACCOUNT
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        <CartPanel />
      </div>
    </header>
  );
}