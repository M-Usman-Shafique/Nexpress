// app/components/ui/Hero.jsx
import Link from "next/link";

export default function Hero() {
  return (
    <section>
      <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
        <div className="hero-img lg:mt-0 lg:col-span-5 lg:flex lg:justify-center lg:order-2 flex justify-center">
          <img src="/bglobe.png" alt="globe" className="md:w-4/5 lg:w-full spin" />
        </div>
        <div className="hero-text place-self-center lg:col-span-7 text-center lg:text-left">
          <h1 className="title max-w-2xl text-4xl font-extrabold tracking-normal md:text-5xl xl:text-6xl pb-3">
            Ultra-Fast Performance And Effortless Content Management
          </h1>
          <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-2xl dark:text-gray-400">
            Experience the Perfect Blend of Speed and Ease with Next.JS and Headless WordPress
          </p>
          <Link href="https://dev-nexpress.pantheonsite.io/wp-admin/index.php" className="cta-button">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
