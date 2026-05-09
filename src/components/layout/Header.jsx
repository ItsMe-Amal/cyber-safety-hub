import { Shield } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-100 bg-white sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="Cyber Safety Hub home">
          <div className="w-9 h-9 rounded-xl bg-teal flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-teal-dark tracking-wider">PARENT-FIRST</p>
            <h1 className="text-base font-bold text-gray-800 leading-tight">Cyber Safety Hub</h1>
          </div>
        </Link>
        <span className="hidden sm:inline-block text-xs font-semibold text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full">
          WIL · Group 18
        </span>
      </div>
    </header>
  );
}
