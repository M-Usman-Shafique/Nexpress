import Link from "next/link";
import { IoChevronUpSharp } from "react-icons/io5";
import { FaGithub, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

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
      className="footer glass-navbar bg-base-200 border-t border-white/15 text-base-content flex flex-col items-center p-4 sm:p-6 md:px-10 md:py-8"
    >
      <nav className="mb-4 flex items-center justify-center flex-wrap gap-6 md:gap-10">
        <Link
          href="https://www.facebook.com/hafizusman619"
          className="fill-current flex items-center gap-1 text-lg text-gray-400 hover:text-white md:text-xl"
        >
          <FaFacebookF/>
          <span className="text-sm">facebook</span>
        </Link>
        <Link
          href="https://twitter.com/UsmanShafiq619"
          className="fill-current flex items-center gap-1 text-lg text-gray-400 hover:text-white md:text-xl"
        >
          <FaXTwitter/>
          <span className="text-sm">Twitter</span>
        </Link>
        <Link
          href="https://www.linkedin.com/in/musmanshafique"
          className="fill-current flex items-center gap-1 text-lg text-gray-400 hover:text-white md:text-xl"
        >
          <FaLinkedinIn/>
          <span className="text-sm">LinkedIn</span>
        </Link>
        <Link
          href="https://github.com/m-usman-shafique"
          className="fill-current flex items-center gap-1 text-lg text-gray-400 hover:text-white md:text-2xl"
        >
          <FaGithub/>
          <span className="text-sm">GitHub</span>
        </Link>
      </nav>
      <div
        onClick={handleScrollTop}
        className="lg:bottom-8 hidden cursor-pointer rounded-sm bg-slate-400 hover:bg-slate-300 p-1 text-black lg:absolute lg:right-10 lg:m-4 lg:flex lg:items-center lg:justify-center"
      >
        <IoChevronUpSharp className="text-xl" />
      </div>
    </footer>
  );
}
