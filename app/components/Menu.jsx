import { Link } from "react-scroll";
import { TiArrowDown } from "react-icons/ti";

export default function Menu() {
  return (
      <div className="flex justify-center items-center gap-4 font-medium cursor-pointer">
        <Link to="cloud" smooth={true} duration={900} className="font-bold text-base">
          IconCloud
        </Link>
        <Link to="card" smooth={true} duration={900} className="font-bold text-base">
          Carousel
        </Link>
        <Link to="foot" smooth={true} duration={900} className="font-bold text-base bg-slate-200 text-black rounded-full">
        <TiArrowDown className="text-3xl"/>
        </Link>
      </div>
  );
}
