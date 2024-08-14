import { Link } from "react-scroll";
import { TiArrowDown } from "react-icons/ti";

export default function Menu() {
  return (
    <div className="hidden cursor-pointer items-center justify-center gap-4 font-medium lg:flex">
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
        className="rounded-full bg-slate-200 text-base font-bold text-black"
      >
        <TiArrowDown className="text-3xl" />
      </Link>
    </div>
  );
}
