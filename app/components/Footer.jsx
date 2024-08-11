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
      className="footer bg-base-200 text-base-content p-10 flex flex-col items-center"
    >
      <nav className="flex justify-center space-x-4 mb-4">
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
      <nav className="flex justify-center items-center gap-5 mb-4">
        <Link href="#" className="fill-current text-gray-400 hover:text-white text-2xl">
        <FaFacebookF />
        </Link>
        <Link href="#" className="fill-current text-gray-400 hover:text-white text-4xl">
        <CiLinkedin />
        </Link>
        <Link href="#" className="fill-current text-gray-400 hover:text-white text-2xl">
        <FaXTwitter />
        </Link>
        <Link href="#" className="fill-current text-gray-400 hover:text-white text-3xl">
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
        className="bg-slate-300 rounded-full text-black absolute right-6 flex items-center justify-center cursor-pointer p-1"
      >
        <ImArrowUp2 className="text-3xl" />
      </div>
    </footer>
  );
}