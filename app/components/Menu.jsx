import { Link } from "react-scroll";

export default function Menu() {
  return (
    <div className="hidden font-semibold text-sm cursor-pointer text-slate-400 items-center justify-center gap-2 lg:flex bg-white/10 border border-white/15 p-1 rounded-full">
      <Link
        to="card"
        smooth={true}
        duration={900}
        className="hover:text-slate-300 hover:bg-white/10 px-3 py-1 rounded-full"
      >
        Cards
      </Link>
      <Link
        to="cloud"
        smooth={true}
        duration={900}
        className="hover:text-slate-300 hover:bg-white/10 px-3 py-1 rounded-full"
      >
        IconCloud
      </Link>
      <Link
        to="testimonials"
        smooth={true}
        duration={900}
        className="hover:text-slate-300 hover:bg-white/10 px-3 py-1 rounded-full"
      >
        Testimonials
      </Link>
    </div>
  );
}
