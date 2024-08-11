import { FaReact } from "react-icons/fa";

export default function Loading() {
  return (
<div className="max-w-full h-[calc(100vh-120px)] flex justify-center items-center">
<FaReact className="text-8xl text-[#0E7490] animate-spin-slow"/>
</div>
  )
}