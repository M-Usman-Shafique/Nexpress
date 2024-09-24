// app/components/ui/CardAnim.jsx
import { FaBookReader } from "react-icons/fa";
import { BsRocketTakeoffFill } from "react-icons/bs";
import { PiPenNibFill } from "react-icons/pi";

export default function CardAnim() {
  return (
    <div className="container">
      <div data-text="Read" style={{ "--r": "25" }} className="glass">
      <FaBookReader />
      </div>
      <div data-text="Write" style={{ "--r": "5" }} className="glass">
        <PiPenNibFill className="text-lg" />
      </div>
      <div data-text="Publish" style={{ "--r": "-15" }} className="glass">
      <BsRocketTakeoffFill />
      </div>
    </div>
  );
}
