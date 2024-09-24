// app/client-layout.js
"use client";
import { SessionProvider } from "next-auth/react";
import Navbar from "@/app/components/Navbar";
import Footer from "./components/Footer";
import { Toaster } from "@/app/components/ui/toaster";

export default function ClientLayout({ children }) {
  return (
    <SessionProvider>
      <main className="min-h-screen flex flex-col bg-black bg-grid-white/[0.06]">
        <Navbar />
        <div className="flex-grow mt-16">
          {children}
        </div>
        <Toaster />
        <Footer />
      </main>
    </SessionProvider>

  );
}
