import { Link } from "react-scroll";
import { IoChevronDownSharp,  } from "react-icons/io5";

export default function Menu() {
  return (
    <div className="hidden cursor-pointer text-slate-400 items-center justify-center gap-4 font-medium lg:flex">
      <Link
        to="card"
        smooth={true}
        duration={900}
        className="text-base font-bold"
      >
        Cards
      </Link>
      <Link
        to="cloud"
        smooth={true}
        duration={900}
        className="text-base font-bold"
      >
        IconCloud
      </Link>
      <Link
        to="carousel"
        smooth={true}
        duration={900}
        className="text-base font-bold"
      >
        Carousel
      </Link>
      <Link
        to="foot"
        smooth={true}
        duration={900}
        className="bg-slate-400 text-base font-bold text-black"
      >
        <IoChevronDownSharp className="text-xl" />
      </Link>
    </div>
  );
}
