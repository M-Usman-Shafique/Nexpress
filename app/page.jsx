"use client";
import { IconCloudDemo } from "./components/ui/IconCloudDemo";
import Testimonials from "./components/ui/Testimonials";
import Hero from "./components/ui/Hero";
import CardAnim from "./components/ui/CardAnim";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden p-4">
      <div
        id="hero"
        className="flex w-full flex-col items-center justify-center gap-10 md:gap-20"
        style={{ height: "calc(100vh - 9.5rem)" }}
      >
        <Hero />
      </div>
      <div id="card" className="flex w-full justify-center mt-32 mb-20">
        <CardAnim />
      </div>
      <div id="cloud" className="flex w-full justify-center overflow-hidden">
        <IconCloudDemo />
      </div>
      <div id="testimonials" className="w-full overflow-hidden">
        <Testimonials />
      </div>
    </main>
  );
}
