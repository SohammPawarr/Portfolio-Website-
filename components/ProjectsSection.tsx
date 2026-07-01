'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Syllo',
    link: 'https://github.com/SohammPawarr/Syllo',
    liveLink: 'https://syllostudy.vercel.app',
    tags: ['Next.js', 'FastAPI', 'Groq AI', 'Celery'],
    image: '/assets/syllo.png',
    summary: 'An AI-powered web app for document analysis, interactive chat, and generating study materials like flashcards and audio summaries.'
  },
  {
    title: 'TaxKar',
    link: 'https://github.com/SohammPawarr/taxkar',
    tags: ['Python (Flask)', 'Financial Calc', 'Responsive'],
    image: '/assets/taxkar.png',
    summary: 'A Python-based web application providing tax, forex, and salary calculations with a responsive interface.'
  },
  {
    title: 'Hemisphere',
    link: 'https://github.com/SohammPawarr/hemisphere',
    tags: ['Flutter', 'Dart', 'Firebase', 'TFLite'],
    image: '/assets/hemisphere.png',
    summary: 'A full-stack Flutter mobile app enhancing neighborhood safety, civic engagement, and environmental tracking.'
  },
  {
    title: 'DocClinic',
    link: 'https://github.com/SohammPawarr/DocClinic',
    tags: ['React.js', 'Express.js', 'Node.js'],
    image: '/assets/docclinic.png',
    summary: 'A full-stack web application for a clinic with online appointment booking and patient management.'
  }
];

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useGSAP(() => {
    gsap.fromTo('.project-char', 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 90%',
          toggleActions: 'restart none restart reset',
        }
      }
    );
  }, { scope: container });

  return (
    <section id="projects" ref={container} className="relative z-10 w-full bg-[#1A1A1A] text-white pt-10 pb-10 md:pb-16">
      <div className="max-w-[90rem] mx-auto px-6 md:px-16 flex flex-col">
        {/* Centered Title with Character Spans for Typing Animation */}
        <div className="flex justify-center w-full mb-10">
          <h2 ref={titleRef} className="font-formula font-bold text-[12vw] md:text-[5vw] leading-[0.9] tracking-normal uppercase text-[#F6F1DF] text-center flex" style={{ transform: 'scaleY(1.1)' }}>
            {'Projects'.split('').map((char, i) => (
              <span key={i} className="opacity-0 inline-block project-char translate-y-4">
                {char}
              </span>
            ))}
          </h2>
        </div>

        <div className="flex flex-col border-t border-zinc-700">
          {projects.map((proj, idx) => (
            <div 
              key={idx} 
              onClick={() => window.open(proj.link, '_blank')}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onTouchStart={() => setHoveredIdx(idx)}
              className="group block relative py-8 md:py-12 border-b border-zinc-700 cursor-pointer overflow-visible"
            >
              {/* Image Frame rising on hover/touch */}
              <div className={`absolute top-6 right-0 sm:right-4 md:top-1/2 md:right-[10%] w-[130px] sm:w-[170px] md:w-[480px] aspect-video md:h-[300px] pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-50 p-1 md:p-3 bg-white shadow-[0_15px_35px_rgba(0,0,0,0.6)] md:shadow-[0_30px_60px_rgba(0,0,0,0.6)] origin-bottom ${
                hoveredIdx === idx ? 'opacity-100 translate-y-0 md:-translate-y-1/2 scale-100 -rotate-3' : 'opacity-0 translate-y-6 md:translate-y-12 scale-95'
              }`}>
                <div className="relative w-full h-full overflow-hidden border border-zinc-200">
                  <Image 
                    src={proj.image} 
                    alt={proj.title} 
                    fill 
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center items-start relative z-10 w-full pl-0 md:pl-12">
                <h3 className="flex items-center font-formula font-bold text-[11vw] sm:text-5xl md:text-5xl text-[#F6F1DF] uppercase transition-colors duration-300 group-active:text-[#FF5A36] group-hover:text-[#FF5A36] leading-[0.9]" style={{ transform: 'scaleY(1.1)' }}>
                  <span className="absolute left-[-2rem] md:static inline-block -rotate-45 md:mr-4 opacity-0 md:-translate-x-4 md:translate-y-4 transition-all duration-300 group-active:opacity-100 group-hover:opacity-100 md:group-hover:translate-x-0 md:group-hover:translate-y-0 text-[#8F75BA] hidden md:inline-block">
                    &#x2794;
                  </span>
                  {proj.title}
                </h3>
                <p className="text-zinc-400 text-sm md:text-base mt-6 max-w-2xl font-medium leading-relaxed transition-colors duration-300 group-hover:text-zinc-300">
                  {proj.summary}
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {proj.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className={`px-3 py-1 font-medium text-xs md:text-sm rounded-sm shadow-sm transition-colors duration-300 ${
                        i === 0 ? 'bg-[#5B3EAD] text-white' : 'bg-[#111111] text-zinc-200 group-hover:bg-[#222222]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                  {proj.liveLink && (
                    <a 
                      href={proj.liveLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="mt-2 md:mt-0 md:ml-auto px-4 py-1 text-sm font-bold bg-[#FF5A36] text-white rounded-sm hover:bg-[#ff7b5e] transition-colors flex items-center justify-center pointer-events-auto"
                      onClick={(e) => e.stopPropagation()}
                    >
                      LIVE ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
