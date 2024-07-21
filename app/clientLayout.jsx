// app/client-layout.js
"use client"
import { SessionProvider } from "next-auth/react";
import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

export default function ClientLayout({ children }) {
  return (
    <SessionProvider>
      <Navbar />
        {children}
      {/* <Footer /> */}
    </SessionProvider>
  );
}
