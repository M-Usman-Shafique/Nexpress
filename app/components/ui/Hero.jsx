import Link from "next/link";
import Particles from "./Particles";

export default function Hero() {
  return (
<section>
    <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
      <Particles />
        <div className="mr-auto place-self-center lg:col-span-7">
            <h1 className="title max-w-2xl text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl pb-3"> Ultra-Fast Performance and Effortless Content Management</h1>
            <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">Experience the Perfect Blend of Speed and Ease with Next.JS and Headless WordPress..</p>
            <Link href="/posts" class="cta-button">Get Started</Link>
        </div>
        <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
            <img src="/bglobe.png" alt="globe" />
        </div>                
    </div>
</section>
  )
}