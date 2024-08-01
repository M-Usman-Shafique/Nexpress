// import Link from "next/link";
import { Link } from "react-scroll";

export default function Menu() {

  // const handleScrollTop = () => {
  //   window.scroll({
  //     top: 0,
  //     behavior: "smooth"
  //   })
  // }
  return (
    <div className="fixed top-16 z-50 left-0 right-0 flex justify-center items-center gap-3 px-3 py-2 rounded-full bg-slate-300 text-black font-medium cursor-pointer">
      {/* <button onClick={handleScrollTop} smooth={true} duration={900} >Hero</button> */}
      <Link to="cloud" smooth={true} duration={900}>Cloud</Link>
      <Link to="card" smooth={true} duration={900} >Carousel</Link>
      <Link to="foot" smooth={true} duration={900} >Bottom</Link>
    </div>
  );
}