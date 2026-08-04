'use client';

import { useState } from 'react';
import Image from 'next/image';
import Accordion from './Accordion';
import { FaPython, FaNodeJs, FaReact, FaFigma, FaGithub, FaDatabase, FaBrain, FaRobot, FaServer, FaCode, FaCheckCircle, FaGitAlt, FaGlobe } from 'react-icons/fa';
import { SiJavascript, SiC, SiMongodb, SiExpress, SiFlask, SiNextdotjs, SiDjango, SiFlutter, SiPycharm, SiCanva, SiAndroidstudio, SiFirebase, SiTypescript, SiDart, SiPostgresql, SiRedis, SiHtml5, SiCss, SiTailwindcss, SiFastapi, SiTensorflow, SiLangchain, SiVercel, SiMapbox } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export default function SkillsExperienceTabs() {
  const [activeTab, setActiveTab] = useState<'SKILLS' | 'EXPERIENCE'>('SKILLS');

  return (
    <div className="w-full flex flex-col items-center w-full max-w-4xl mx-auto">

      {/* Centered Brutalist Toggle with Animated Switch */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-8 mb-10 md:mb-12 w-full group pt-4 md:pt-0 pb-4">
        <button
          onClick={() => setActiveTab('SKILLS')}
          className={`font-formula font-bold text-[8.5vw] sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-wider transition-all duration-500 leading-none ${
            activeTab === 'SKILLS' 
              ? 'text-[#FF5A36] drop-shadow-[0_0_20px_rgba(255,90,54,0.4)]' 
              : 'text-transparent [-webkit-text-stroke:1px_#666] hover:[-webkit-text-stroke:1.5px_#FF5A36]'
          }`}
          style={{ transform: 'scaleY(1.1)', transformOrigin: 'bottom' }}
        >
          SKILLS
        </button>

        {/* Brutalist Mechanical Toggle Switch */}
        <button
          onClick={() => setActiveTab(activeTab === 'SKILLS' ? 'EXPERIENCE' : 'SKILLS')}
          className="relative w-16 sm:w-20 md:w-24 h-8 sm:h-10 md:h-12 bg-[#111111] border-2 border-[#FF5A36]/80 rounded-sm p-1 md:p-1.5 cursor-pointer transition-all duration-300 hover:border-[#FF5A36] hover:shadow-[0_0_15px_rgba(255,90,54,0.3)] shrink-0 flex items-center shadow-inner self-center -translate-y-1 sm:-translate-y-1.5 md:-translate-y-2"
          aria-label="Toggle Skills and Experience"
        >
          <div
            className={`w-6 sm:w-8 md:w-9 h-6 sm:h-8 md:h-9 bg-[#FF5A36] rounded-none shadow-[0_0_12px_rgba(255,90,54,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] flex items-center justify-center ${
              activeTab === 'EXPERIENCE' ? 'translate-x-8 sm:translate-x-10 md:translate-x-12' : 'translate-x-0'
            }`}
          >
            <div className="w-2 sm:w-2.5 md:w-3 h-2 sm:h-2.5 md:h-3 bg-[#111111] rounded-none" />
          </div>
        </button>

        <button
          onClick={() => setActiveTab('EXPERIENCE')}
          className={`font-formula font-bold text-[8.5vw] sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-wider transition-all duration-500 leading-none ${
            activeTab === 'EXPERIENCE' 
              ? 'text-[#FF5A36] drop-shadow-[0_0_20px_rgba(255,90,54,0.4)]' 
              : 'text-transparent [-webkit-text-stroke:1px_#666] hover:[-webkit-text-stroke:1.5px_#FF5A36]'
          }`}
          style={{ transform: 'scaleY(1.1)', transformOrigin: 'bottom' }}
        >
          EXPERIENCE
        </button>
      </div>

      {/* Content Area */}
      <div className="relative w-full overflow-visible min-h-[180px] md:min-h-[400px]">

        {/* SKILLS Content */}
        <div
          className={`w-full transition-all duration-700 ease-in-out ${activeTab === 'SKILLS' ? 'translate-x-0 opacity-100 relative z-10' : '-translate-x-16 opacity-0 absolute top-0 pointer-events-none'}`}
        >
          <Accordion items={[
            {
              title: "Languages & Frontend",
              content: (
                <div className="flex flex-wrap gap-2 md:gap-3 mt-2">
                  {[
                    { name: 'Python', icon: <FaPython /> },
                    { name: 'JavaScript', icon: <SiJavascript /> },
                    { name: 'TypeScript', icon: <SiTypescript /> },
                    { name: 'SQL', icon: <FaDatabase /> },
                    { name: 'Dart', icon: <SiDart /> },
                    { name: 'C', icon: <SiC /> },
                    { name: 'React.js', icon: <FaReact /> },
                    { name: 'Next.js', icon: <SiNextdotjs /> },
                    { name: 'Flutter', icon: <SiFlutter /> },
                    { name: 'HTML5', icon: <SiHtml5 /> },
                    { name: 'CSS3', icon: <SiCss /> },
                    { name: 'Tailwind CSS', icon: <SiTailwindcss /> }
                  ].map(skill => (
                    <span key={skill.name} className="flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full border border-zinc-700 bg-zinc-800/50 text-[#F6F1DF] text-xs md:text-base tracking-wide">
                      <span className="text-[#FF5A36] text-sm md:text-lg">{skill.icon}</span> {skill.name}
                    </span>
                  ))}
                </div>
              )
            },
            {
              title: "Backend & AI/ML",
              content: (
                <div className="flex flex-wrap gap-2 md:gap-3 mt-2">
                  {[
                    { name: 'Node.js', icon: <FaNodeJs /> },
                    { name: 'FastAPI', icon: <SiFastapi /> },
                    { name: 'Flask', icon: <SiFlask /> },
                    { name: 'Django', icon: <SiDjango /> },
                    { name: 'Express.js', icon: <SiExpress /> },
                    { name: 'PostgreSQL', icon: <SiPostgresql /> },
                    { name: 'MongoDB', icon: <SiMongodb /> },
                    { name: 'Redis', icon: <SiRedis /> },
                    { name: 'LangChain', icon: <SiLangchain /> },
                    { name: 'Groq AI', icon: <FaBrain /> },
                    { name: 'TensorFlow Lite', icon: <SiTensorflow /> },
                    { name: 'FastEmbed', icon: <FaCode /> },
                    { name: 'RAG', icon: <FaRobot /> },
                    { name: 'Vector Embeddings', icon: <FaDatabase /> },
                    { name: 'Celery', icon: <FaServer /> }
                  ].map(skill => (
                    <span key={skill.name} className="flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full border border-zinc-700 bg-zinc-800/50 text-[#F6F1DF] text-xs md:text-base tracking-wide">
                      <span className="text-[#FF5A36] text-sm md:text-lg">{skill.icon}</span> {skill.name}
                    </span>
                  ))}
                </div>
              )
            },
            {
              title: "Tools & Practices",
              content: (
                <div className="flex flex-wrap gap-2 md:gap-3 mt-2">
                  {[
                    { name: 'Git & GitHub', icon: <FaGithub /> },
                    { name: 'Firebase', icon: <SiFirebase /> },
                    { name: 'Figma', icon: <FaFigma /> },
                    { name: 'Vercel', icon: <SiVercel /> },
                    { name: 'Mapbox', icon: <SiMapbox /> },
                    { name: 'REST APIs', icon: <FaGlobe /> },
                    { name: 'Agile', icon: <FaCheckCircle /> },
                    { name: 'CI/CD', icon: <FaGitAlt /> },
                    { name: 'Android Studio', icon: <SiAndroidstudio /> },
                    { name: 'VS Code', icon: <VscVscode /> }
                  ].map(skill => (
                    <span key={skill.name} className="flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full border border-zinc-700 bg-zinc-800/50 text-[#F6F1DF] text-xs md:text-base tracking-wide">
                      <span className="text-[#FF5A36] text-sm md:text-lg">{skill.icon}</span> {skill.name}
                    </span>
                  ))}
                </div>
              )
            }
          ]} />
        </div>

        {/* EXPERIENCE Content */}
        <div
          className={`w-full transition-all duration-700 ease-in-out ${activeTab === 'EXPERIENCE' ? 'translate-x-0 opacity-100 relative z-10' : 'translate-x-16 opacity-0 absolute top-0 pointer-events-none'}`}
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-10 sm:gap-y-10 md:gap-x-12 md:gap-y-6 w-full mt-2 md:mt-0 place-items-start justify-items-center max-w-lg mx-auto">
            
            {/* Cipla Logo */}
            <div className="flex flex-col items-center gap-2 sm:gap-4 md:gap-3 w-[95px] sm:w-[130px] md:w-[140px]">
               <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-28 md:h-28 flex items-center justify-center relative">
                 <Image src="/assets/cipla.png" alt="Cipla" fill className="object-contain" />
               </div>
               <span className="text-[#F6F1DF] font-formula font-bold text-base sm:text-xl md:text-xl uppercase tracking-widest text-center leading-[0.9]" style={{ transform: 'scaleY(1.1)' }}>
                 Cipla Ltd.
               </span>
            </div>
            
            {/* Jio Logo */}
            <div className="flex flex-col items-center gap-2 sm:gap-4 md:gap-3 w-[95px] sm:w-[130px] md:w-[140px]">
               <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-28 md:h-28 flex items-center justify-center relative">
                 <Image src="/assets/Jio.png" alt="Jio" fill className="object-contain" />
               </div>
               <span className="text-[#F6F1DF] font-formula font-bold text-base sm:text-xl md:text-xl uppercase tracking-widest text-center leading-[0.9]" style={{ transform: 'scaleY(1.1)' }}>
                 Jio
               </span>
            </div>

            {/* Ghostnett Logo */}
            <div className="flex flex-col items-center gap-2 sm:gap-4 md:gap-3 w-[95px] sm:w-[130px] md:w-[140px]">
               <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-28 md:h-28 flex items-center justify-center relative">
                 <Image src="/assets/ghostnett.png" alt="Ghostnett" fill className="object-contain" />
               </div>
               <span className="text-[#F6F1DF] font-formula font-bold text-base sm:text-xl md:text-xl uppercase tracking-widest text-center leading-[0.9]" style={{ transform: 'scaleY(1.1)' }}>
                 Ghostnett
               </span>
            </div>
            
            {/* Technowin Logo */}
            <div className="flex flex-col items-center gap-2 sm:gap-4 md:gap-3 w-[95px] sm:w-[130px] md:w-[140px]">
               <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-28 md:h-28 flex items-center justify-center relative">
                 <Image src="/assets/technowin.png" alt="Technowin" fill className="object-contain" />
               </div>
               <span className="text-[#F6F1DF] font-formula font-bold text-base sm:text-xl md:text-lg uppercase tracking-widest text-center leading-[0.9]" style={{ transform: 'scaleY(1.1)' }}>
                 Technowin IT INFRA LTD
               </span>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
