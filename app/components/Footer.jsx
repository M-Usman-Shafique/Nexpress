import Link from "next/link";
import { ImArrowUp2 } from "react-icons/im";
import { FaFacebookF } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

export default function Footer() {
  const handleScrollTop = () => {
    window.scroll({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      id="foot"
      className="footer bg-base-200 text-base-content p-4 sm:p-6 md:p-10 flex flex-col items-center"
    >
      <nav className="flex flex-wrap justify-center space-x-4 mb-4">
        <Link className="link link-hover" href="#">
          About
        </Link>
        <Link className="link link-hover" href="#">
          Contact Us
        </Link>
        <Link className="link link-hover" href="#">
          Privacy Policy
        </Link>
        <Link className="link link-hover" href="#">
          Feedback
        </Link>
      </nav>
      <nav className="flex justify-center items-center gap-3 md:gap-5 mb-4">
        <Link
          href="https://www.facebook.com/hafizusman619"
          className="fill-current text-gray-400 hover:text-white text-xl md:text-2xl"
        >
          <FaFacebookF />
        </Link>
        <Link
          href="https://www.linkedin.com/in/musmanshafique"
          className="fill-current text-gray-400 hover:text-white text-3xl md:text-4xl"
        >
          <CiLinkedin />
        </Link>
        <Link
          href="https://twitter.com/UsmanShafiq619"
          className="fill-current text-gray-400 hover:text-white text-xl md:text-2xl"
        >
          <FaXTwitter />
        </Link>
        <Link
          href="https://github.com/m-usman-shafique"
          className="fill-current text-gray-400 hover:text-white text-2xl md:text-3xl"
        >
          <FaGithub />
        </Link>
      </nav>
      <aside className="text-center text-gray-400">
        <p>
          Copyright © {new Date().getFullYear()} — Decoupled Architecture:
          Next.JS & WordPress
        </p>
      </aside>
      <div
        onClick={handleScrollTop}
        smooth={true}
        duration={900}
        className="hidden lg:flex bg-slate-300 rounded-full text-black lg:absolute lg:bottom-62 lg:right-10 lg:m-4 lg:items-center lg:justify-center cursor-pointer p-1"
      >
        <ImArrowUp2 className="text-2xl md:text-3xl" />
      </div>
    </footer>
  );
}
