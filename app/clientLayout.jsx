// app/client-layout.js
"use client";
import { SessionProvider } from "next-auth/react";
import Navbar from "@/app/components/nav/Navbar";
import Footer from "./components/Footer";
import { Toaster } from "@/app/components/ui/toaster"

export default function ClientLayout({ children }) {
  return (
    <SessionProvider>
      <Navbar />
      {children}
      <Toaster />
      <Footer />
    </SessionProvider>
  );
}
