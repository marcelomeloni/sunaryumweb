"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
          : "bg-white/50 backdrop-blur-sm py-6"
      } px-[5%] flex justify-between items-center`}
    >
      <Link href="/">
        <Image
          src="/assets/orange_logo.png"
          alt="Sunaryum Logo"
          width={150}
          height={40}
          className="h-10 w-auto transition-transform duration-300 hover:scale-105"
        />
      </Link>

      <button
        className="md:hidden text-dark text-2xl focus:outline-none"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        <i className={`fas ${isMenuOpen ? "fa-times" : "fa-bars"}`}></i>
      </button>

      <nav
        className={`${
          isMenuOpen
            ? "absolute top-full left-0 w-full bg-white shadow-lg flex flex-col py-4 px-[5%]"
            : "hidden md:flex"
        } transition-all duration-300`}
      >
        <ul className="flex flex-col md:flex-row gap-4 md:gap-6">
          <li className="relative group">
            <Link
              href="#learn"
              className="text-dark font-medium uppercase tracking-wide py-2 md:py-4 px-2 hover:text-primary transition-colors flex items-center gap-2"
            >
              Learn <i className="fas fa-angle-down text-sm transition-transform group-hover:rotate-180"></i>
            </Link>
            <div className="md:absolute md:top-full md:left-0 md:hidden group-hover:flex flex-col bg-white md:shadow-xl md:rounded-xl md:w-56 overflow-hidden md:opacity-0 md:group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0 transition-all duration-300 pl-4 md:pl-0">
              <Link href="/learn/what-is-sunaryum/" className="block px-4 py-3 text-sm hover:text-primary hover:bg-primary/10 transition-colors">What is Sunaryum?</Link>
              <Link href="/learn/how-to-get-tokens/" className="block px-4 py-3 text-sm border-t border-gray-100 md:border-t-0 hover:text-primary hover:bg-primary/10 transition-colors">How to get tokens</Link>
              <Link href="/learn/how-to-spend-my-tokens/" className="block px-4 py-3 text-sm border-t border-gray-100 md:border-t-0 hover:text-primary hover:bg-primary/10 transition-colors">How to spend my tokens</Link>
              <Link href="/learn/read-the-whitepaper/" className="block px-4 py-3 text-sm border-t border-gray-100 md:border-t-0 hover:text-primary hover:bg-primary/10 transition-colors">Read the Whitepaper</Link>
            </div>
          </li>
          
          <li className="relative group">
            <Link
              href="#build"
              className="text-dark font-medium uppercase tracking-wide py-2 md:py-4 px-2 hover:text-primary transition-colors flex items-center gap-2"
            >
              Build <i className="fas fa-angle-down text-sm transition-transform group-hover:rotate-180"></i>
            </Link>
            <div className="md:absolute md:top-full md:left-0 md:hidden group-hover:flex flex-col bg-white md:shadow-xl md:rounded-xl md:w-48 overflow-hidden md:opacity-0 md:group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0 transition-all duration-300 pl-4 md:pl-0">
              <Link href="/build/run-fullnode/" className="block px-4 py-3 text-sm hover:text-primary hover:bg-primary/10 transition-colors">Run a Full Node</Link>
              <Link href="/build/run-micronode/" className="block px-4 py-3 text-sm border-t border-gray-100 md:border-t-0 hover:text-primary hover:bg-primary/10 transition-colors">Run a Micro Node</Link>
              <Link href="/build/where-buy/" className="block px-4 py-3 text-sm border-t border-gray-100 md:border-t-0 hover:text-primary hover:bg-primary/10 transition-colors">Where to Buy</Link>
            </div>
          </li>

          <li className="relative group">
            <Link
              href="#community"
              className="text-dark font-medium uppercase tracking-wide py-2 md:py-4 px-2 hover:text-primary transition-colors flex items-center gap-2"
            >
              Community <i className="fas fa-angle-down text-sm transition-transform group-hover:rotate-180"></i>
            </Link>
            <div className="md:absolute md:top-full md:left-0 md:hidden group-hover:flex flex-col bg-white md:shadow-xl md:rounded-xl md:w-56 overflow-hidden md:opacity-0 md:group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0 transition-all duration-300 pl-4 md:pl-0">
              <Link href="/community/social/" className="block px-4 py-3 text-sm hover:text-primary hover:bg-primary/10 transition-colors">Sunaryum Social Medias</Link>
              <Link href="/community/events/" className="block px-4 py-3 text-sm border-t border-gray-100 md:border-t-0 hover:text-primary hover:bg-primary/10 transition-colors">Events</Link>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
}
