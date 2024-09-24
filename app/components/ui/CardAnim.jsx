// app/components/ui/CardAnim.jsx
import { FaBookReader } from "react-icons/fa";
import { BsRocketTakeoffFill } from "react-icons/bs";
import { PiPenNibBold } from "react-icons/pi";
import { FaPenNib } from "react-icons/fa6";
import { PiPenNibFill } from "react-icons/pi";

export default function CardAnim() {
  return (
    <div className="container">
      <div data-text="Read" style={{ "--r": "25" }} className="glass">
      <FaBookReader />
      </div>
      <div data-text="Write" style={{ "--r": "5" }} className="glass">
{/*         <svg
          viewBox="0 0 640 512"
          height="1em"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M392.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm80.6 120.1c-12.5 12.5-12.5 32.8 0 45.3L562.7 256l-89.4 89.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l112-112c12.5-12.5 12.5-32.8 0-45.3l-112-112c-12.5-12.5-32.8-12.5-45.3 0zm-306.7 0c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3l112 112c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256l89.4-89.4c12.5-12.5 12.5-32.8 0-45.3z"></path>
        </svg> */}
        <PiPenNibBold />
        <PiPenNibFill />
        <FaPenNib />
      </div>
      <div data-text="Publish" style={{ "--r": "-15" }} className="glass">
      <BsRocketTakeoffFill />
      </div>
    </div>
  );
}
