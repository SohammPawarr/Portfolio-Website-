'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 flex flex-col md:flex-row items-center justify-between px-6 py-4 md:py-6 md:px-12 mix-blend-difference gap-2 md:gap-0">
      {/* Expanding Initials Logo */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className="group flex cursor-pointer font-formula font-bold text-[#FF5A36] text-3xl md:text-4xl uppercase mt-1 select-none"
      >
        <div className="flex">
          <span>S</span>
          <span className={`transition-all duration-500 ease-in-out overflow-hidden whitespace-nowrap ${isExpanded ? 'max-w-[150px] opacity-100' : 'max-w-0 opacity-0 group-hover:max-w-[150px] group-hover:opacity-100'}`}>
            oham&nbsp;
          </span>
        </div>
        <div className="flex">
          <span>S</span>
          <span className={`transition-all duration-500 ease-in-out overflow-hidden whitespace-nowrap ${isExpanded ? 'max-w-[50px] opacity-100' : 'max-w-0 opacity-0 group-hover:max-w-[50px] group-hover:opacity-100'}`}>
            &nbsp;
          </span>
        </div>
        <div className="flex">
          <span>P</span>
          <span className={`transition-all duration-500 ease-in-out overflow-hidden whitespace-nowrap ${isExpanded ? 'max-w-[150px] opacity-100' : 'max-w-0 opacity-0 group-hover:max-w-[150px] group-hover:opacity-100'}`}>
            awar
          </span>
        </div>
      </div>

      <nav className="flex items-center justify-center flex-nowrap whitespace-nowrap gap-2 sm:gap-4 md:gap-10 text-zinc-300 text-[2.7vw] sm:text-xs md:text-base font-medium tracking-wide w-full md:w-auto overflow-x-auto no-scrollbar">
        <Link href="#skills" className="hover:text-[#FF5A36] transition-colors">SKILLS & EXPERIENCE</Link>
        <Link href="#projects" className="hover:text-[#FF5A36] transition-colors">PROJECTS</Link>
        <Link href="#contact" className="hover:text-[#FF5A36] transition-colors">CONTACT</Link>
        <a href="https://sohammresume.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#FF5A36] hover:text-white transition-colors font-bold">
          RESUME
        </a>
      </nav>
    </header>
  );
}
