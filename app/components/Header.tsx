
"use client";
import Link from "next/link";
import { Phone } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-[#1a3c6b] text-white sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold font-serif">
          CT PLUMBERS
        </Link>
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/services" className="hover:text-[#f59e0b]">
            Services
          </Link>
          <Link href="/about" className="hover:text-[#f59e0b]">
            About
          </Link>
          <Link href="/contact" className="hover:text-[#f59e0b]">
            Contact
          </Link>
        </nav>
        <div className="flex items-center space-x-4">
          <a
            href="tel:0861666783"
            className="flex items-center space-x-2 hover:text-[#f59e0b]"
          >
            <Phone size={20} />
            <span className="font-bold">0861 666 783</span>
          </a>
          <Link
            href="/contact"
            className="hidden md:inline-block bg-[#f59e0b] text-white px-6 py-2 rounded-full font-bold hover:bg-opacity-90"
          >
            Book a Local Plumber
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
