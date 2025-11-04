"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolling, setScrolling] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Handle scroll event to add shadow effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 py-4 px-6 bg-gradient-to-r from-red-500 to-red-700 dark:from-red-900 dark:to-red-800 transition-all duration-300 ${
        scrolling ? "shadow-lg" : "shadow-none"
      }`}
    >
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <Image
            src="/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="object-cover"
          />
          <span className="text-white text-xl font-bold">
            Verifikasi Sertifikat
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link
            href="/"
            className="text-white text-lg hover:text-red-200 transition-colors duration-300"
          >
            Beranda
          </Link>
          <Link
            href="https://bismareducation.com/" target="_blank"
            className="text-white text-lg hover:text-red-200 transition-colors duration-300"
          >
            Tentang
          </Link>
          <Link
            href="#kontak"
            className="text-white text-lg hover:text-red-200 transition-colors duration-300"
          >
            Kontak
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center">
          <button className="text-white" onClick={toggleMenu}>
            <svg
              className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-red-700 text-white space-y-4 py-4 px-6">
          <Link href="/" className="block">
            Beranda
          </Link>
          <Link href="#tentang" className="block">
            Tentang
          </Link>
          <Link href="#kontak" className="block">
            Kontak
          </Link>
        </div>
      )}
    </nav>
  );
}
