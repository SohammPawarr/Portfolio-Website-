import Image from 'next/image';
import Header from '@/components/Header';
import SkillsExperienceTabs from '@/components/SkillsExperienceTabs';
import ProjectsSection from '@/components/ProjectsSection';
import TextMarquee from '@/components/TextMarquee';
import ContactSection from '@/components/ContactSection';
import ProfileVideo from '@/components/ProfileVideo';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative bg-[#111111] w-full overflow-clip">

      {/* Hero Section - Sticky so it stays in background when scrolling */}
      <section className="sticky top-0 min-h-screen md:h-screen w-full flex flex-col items-center justify-center px-6 md:px-16 pt-16 sm:pt-20 md:pt-0 pb-8 md:pb-0 overflow-hidden">
        <Header />
        <div className="flex flex-col md:flex-row w-full max-w-[90rem] gap-8 md:gap-16 items-center justify-between mt-0 md:mt-20">

          {/* Left Side: Huge Text */}
          <div className="w-full md:w-7/12 flex flex-col items-start order-1 md:order-1 mt-0">
            <h1 className="font-formula font-bold leading-[0.88] md:leading-[0.90] tracking-normal uppercase text-left w-full flex flex-col" style={{ transform: 'scaleY(1.1)' }}>
              <span className="text-[#F6F1DF]/75 text-[7.5vw] sm:text-[7vw] md:text-[9.5vw] font-semibold tracking-wider mb-1 md:mb-0">HI I AM</span>
              <span className="text-[#FF5A36] text-[15vw] sm:text-[14vw] md:text-[9.5vw] font-black drop-shadow-[0_0_25px_rgba(255,90,54,0.3)]">SOHAM PAWAR</span>
              <span className="text-[#F6F1DF] text-[12vw] sm:text-[11vw] md:text-[9.5vw] mt-1 md:mt-0">A SOFTWARE</span>
              <span className="text-[#F6F1DF] text-[10.3vw] sm:text-[9.5vw] md:text-[9.5vw] mt-0.5 md:mt-0">DEVELOPER.</span>
            </h1>
          </div>

          {/* Right Side: Intro & Memoji */}
          <div className="w-full md:w-5/12 flex flex-col items-center gap-6 md:gap-8 order-2 md:order-2">

            <div className="flex flex-col items-center w-full max-w-md mt-4 md:-mt-12">
              <div className="relative w-full aspect-[1.83] max-w-[22rem] md:max-w-none md:w-[26rem] md:h-[14.2rem] overflow-visible flex items-center justify-center mb-6">
                <div className="absolute inset-0 bg-[#EFEFEF] overflow-hidden rounded-2xl shadow-2xl">
                  <ProfileVideo />
                </div>

                {/* Decorative stickers */}
                <div className="absolute -top-4 -left-6 bg-purple-600 text-white font-formula px-3 py-1.5 -rotate-12 rounded-sm text-lg md:text-xl shadow-xl border border-purple-500 pt-2 z-10">YO!</div>
                <div className="absolute top-2 -right-4 bg-emerald-500 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rotate-12 shadow-xl border-2 border-[#111111] z-10">
                  <span className="text-lg md:text-xl">👋</span>
                </div>
              </div>

              <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium text-center">
                I am Soham Pawar, a software developer with generalist experience in building robust web applications, UI architectures, and consumer software. I love everything that has to do with code, system design, and technology. As a passionate builder, the balance of engineering and design is the perfect playground for me.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Next Section (Skills & Experience) that scrolls OVER the hero */}
      <section id="skills" className="relative z-10 w-full bg-[#1A1A1A] border-t border-zinc-900 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">

        {/* Slanted Marquee Band overlapping the sections */}
        <div className="absolute top-0 left-0 w-full -translate-y-1/2 overflow-hidden bg-[#FF5A36] py-3 md:py-5 -rotate-3 scale-105 shadow-2xl flex whitespace-nowrap">
          <div className="flex w-fit">
            {/* We duplicate the span exactly twice for seamless infinite scroll. */}
            <span className="flex text-[#F6F1DF] font-formula font-bold text-3xl md:text-5xl uppercase tracking-wide">
              &nbsp;TAILWIND ✦ FULL-STACK DEV ✦ MERN ✦ REACT ✦ NEXT.JS ✦ NODE.JS ✦ PYTHON✦ TYPESCRIPT ✦
            </span>
          </div>
        </div>

        {/* Content for the new section */}
        <div className="pt-28 md:pt-48 pb-6 md:pb-12 px-6 md:px-16 flex flex-col md:flex-row w-full max-w-[90rem] mx-auto gap-16">

          {/* Left Side: Huge Text & Graphics (like the reference) */}
          <div className="hidden md:flex w-full md:w-1/2 flex-col">
            <h2 className="font-formula font-bold text-[11vw] sm:text-[10vw] md:text-[6.5vw] leading-[1.1] md:leading-[0.9] tracking-normal uppercase text-left w-full md:pb-0" style={{ transform: 'scaleY(1.1)' }}>
              <span className="text-[#F6F1DF]">DEEP INTO</span> <br />
              <span className="text-[#FF5A36]">WEB</span> <br />
              <span className="text-[#FF5A36]">DEVELOPMENT,</span> <br />
              <span className="text-[#F6F1DF]">AI/ML, DSA</span> <br />
              <span className="text-[#F6F1DF]">& SYSTEM DESIGN</span>
            </h2>
          </div>

          {/* Right Side: Tab Switcher & Accordions */}
          <div className="w-full md:w-1/2 flex flex-col mt-2 md:-mt-3 lg:-mt-4 relative overflow-visible pb-0">
            <SkillsExperienceTabs />
          </div>

        </div>

      </section>

      <TextMarquee />
      <ProjectsSection />
      <ContactSection />
      <Footer />

    </main>
  );
}
