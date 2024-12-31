// app/components/ui/Hero.jsx
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section>
      <div className="mx-auto grid max-w-screen-xl px-4 py-8 lg:grid-cols-12 lg:gap-8 lg:py-16 xl:gap-0">
        <div className="hero-img flex justify-center lg:order-2 lg:col-span-5 lg:mt-0 lg:flex lg:justify-center">
          <Image
            src="/globe.png"
            alt="globe"
            width={270}
            height={270}
            priority
            className="spin md:w-4/5 lg:w-full"
          />
        </div>
        <div className="hero-text place-self-center text-center lg:col-span-7 lg:text-left">
          <h1 className="title max-w-2xl pb-3 text-4xl font-extrabold tracking-normal md:text-5xl xl:text-6xl">
            Ultra-Fast Performance And Effortless Content Management
          </h1>
          <p className="mb-6 max-w-2xl font-light text-gray-500 md:text-lg lg:mb-8 lg:text-2xl dark:text-gray-400">
            Experience the Perfect Blend of Speed and Ease with Next.JS and
            Headless WordPress
          </p>
          <button className="brow-btn">
            <Link href="/posts" className="browse">
              <span>Browse</span>
            </Link>
          </button>
        </div>
      </div>
    </section>
  );
}
