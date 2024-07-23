// app/client-layout.js
"use client";
import { SessionProvider } from "next-auth/react";
import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
import { Toaster } from "@/app/components/ui/toaster"

export default function ClientLayout({ children }) {
  return (
    <SessionProvider>
      <Navbar />
      {children}
      <Toaster />
      {/* <Footer /> */}
    </SessionProvider>
  );
}
