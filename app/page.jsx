// "use client";
// import { IconCloudDemo } from "./components/ui/IconCloudDemo";
// import Carousel from "./components/ui/Carousel";
// import Hero from "./components/ui/Hero";
// import Particles from "./components/ui/Particles";

// export default function Page() {

//   return (
//     <main className="flex flex-col justify-center items-center min-h-screen p-4 overflow-hidden">
//       <div id="hero" className="flex flex-col justify-center items-center gap-10 md:gap-20 w-full" style={{ height: 'calc(100vh - 9.5rem)' }}>
//         <Particles>
//         <Hero />
//         </Particles>
//       </div>
//       <div id="cloud" className="w-full flex justify-center overflow-hidden">
//         <IconCloudDemo />
//       </div>
//       <div id="card" className="w-full overflow-hidden">
//         <Carousel/>
//       </div>
//     </main>
//   );
// }





"use client";
import { IconCloudDemo } from "./components/ui/IconCloudDemo";
import Carousel from "./components/ui/Carousel";
import Hero from "./components/ui/Hero";

export default function Page() {
  return (
    <main className="flex flex-col justify-center items-center min-h-screen p-4 overflow-hidden">
      <div id="hero" className="flex flex-col justify-center items-center gap-10 md:gap-20 w-full" style={{ height: 'calc(100vh - 9.5rem)' }}>
        <Hero />
      </div>
      <div id="cloud" className="w-full flex justify-center overflow-hidden">
        <IconCloudDemo />
      </div>
      <div id="card" className="w-full overflow-hidden">
        <Carousel />
      </div>
    </main>
  );
}
