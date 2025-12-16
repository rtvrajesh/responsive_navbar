import { useState } from "react"
import { FaBars } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-gray-700">
        <div className="h-16 flex justify-between items-center">
            <div className="text-xl text-white px-4">Cand Dev</div>
            <div className="hidden sm:block">
                <a href="/" className="text-white px-4">Home</a>
                <a href="/" className="text-white px-4">Services</a>
                <a href="/" className="text-white px-4">About</a>
                <a href="/" className="text-white px-4">Contact</a>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="block sm:hidden px-4 text-white text-2xl"><FaBars /></button>
        </div>
            <div className={`${isOpen ? "block":"hidden"} sm:hidden space-y-2 pb-3 text-center`}>
                <a href="/" className="text-white px-4 block">Home</a>
                <a href="/" className="text-white px-4 block">Services</a>
                <a href="/" className="text-white px-4 block">About</a>
                <a href="/" className="text-white px-4 block">Contact</a>
            </div>
    </nav>
  )
}

export default Navbar