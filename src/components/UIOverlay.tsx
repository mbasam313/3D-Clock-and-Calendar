import React from 'react';
import { Calendar3D } from './Calendar3D';
import { Barcode, CheckerBoard, CartoonFace, TagBanner, SmileyFace } from './SVGs';

export const UIOverlay = () => {
  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-6 lg:p-8 xl:px-12 pointer-events-none text-black selection:bg-yellow-300 overflow-hidden" style={{ backgroundColor: '#f2e8d3', fontFamily: 'Inter, sans-serif' }}>
      
      {/* BACKGROUND TEXTURE/NOISE */}
      <div className="absolute inset-0 opacity-[0.25] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* TOP STRIP - Hidden on mobile/watch */}
      <div className="hidden sm:flex flex-row justify-between items-center w-full relative z-10 border-b-[2px] border-black pb-4 sm:pb-6 lg:pb-6">
        
        {/* Left Barcode area */}
        <div className="flex flex-col items-center transform scale-75 md:scale-100 origin-left">
          <Barcode />
          <div className="flex tracking-[0.6em] font-black text-[10px] mt-1 ml-1 uppercase">
            WANTWANT
          </div>
        </div>

        {/* Center Tag */}
        <div className="hidden md:flex items-center xl:ml-12 transform scale-75 xl:scale-100">
          <TagBanner />
        </div>

        {/* Checkerboard */}
        <div className="hidden lg:flex flex-grow items-center justify-center px-4 xl:px-16 overflow-hidden opacity-95 mx-4">
          <CheckerBoard />
        </div>

        {/* Cartoon Face */}
        <div className="hidden sm:flex items-center pr-4 xl:pr-10 transform scale-75 xl:scale-100 origin-right">
          <CartoonFace />
        </div>

        {/* Right Info */}
        <div className="flex flex-col items-end md:items-start w-auto md:w-64 pt-1 text-right md:text-left flex-shrink-0">
          <h2 className="text-[#a17e33] font-[900] text-[13px] sm:text-[16px] md:text-lg lg:text-[22px] tracking-tight uppercase leading-[1.0] font-sans">DISPLAY OF DESIGN<br/>PROJECT</h2>
          <p className="hidden md:block text-[6px] lg:text-[7px] leading-tight mt-2 font-semibold tracking-wide">
            It mainly shows the work content of 2026<br/>
            The works here are only for communication and display<br/>
            Not for other purposes
          </p>
        </div>
      </div>

      {/* MID SECTION */}
      <div className="flex flex-col sm:flex-row flex-grow relative w-full pt-2 sm:pt-4 pb-2 sm:pb-6 overflow-hidden">
        
        {/* Left Column */}
        <div className="hidden sm:flex flex-col relative z-10 pt-4 pb-8 pl-[4%] w-[35%] h-full">

          {/* Abstract Diagonal Line - Localized for precision */}
          <svg className="absolute left-[-15%] top-[15%] w-[120%] h-[100%] pointer-events-none z-[-1]" preserveAspectRatio="none">
            <line x1="0" y1="20%" x2="100%" y2="85%" stroke="#111" strokeWidth="2" />
          </svg>

          <div className="flex flex-col relative w-full items-start justify-center h-full mt-[-15%]">
            <h1 className="text-[12vw] sm:text-[11vw] md:text-[12vw] font-[900] leading-[0.82] tracking-[-0.04em] text-[#111]" style={{ fontFamily: '"Arial Black", "Heiti SC", sans-serif' }}>
              <span className="mr-[0.02em]">工</span>
              <span className="ml-[0.02em]">作</span>
              <br/>
              <span className="mr-[0.02em]">总</span>
              <span className="ml-[0.02em]">结</span>
            </h1>
          </div>

          <div className="absolute left-[38%] top-[70%] lg:top-[65%] flex flex-col items-center">
            <SmileyFace />
            <svg width="10" height="8" viewBox="0 0 10 8" className="mt-2" fill="#111">
              <polygon points="5,8 0,0 10,0" />
            </svg>
          </div>
          
          <div className="absolute left-[34%] top-[86%] lg:top-[82%] flex items-end max-w-full">
            <div className="text-[10px] lg:text-[12px] font-[900] leading-[1.1] tracking-widest uppercase ml-1 lg:ml-2 whitespace-nowrap text-[#111]">
              WELCOME TO WATCH<br/>
              MY WORK 2026
            </div>
          </div>
        </div>

        {/* Center 3D Calendar Container */}
        <div className="w-full sm:w-[65%] h-[110%] absolute sm:relative right-0 z-20 pointer-events-auto mt-0 px-0 sm:px-4 flex items-center justify-center">
          <div className="absolute inset-0 max-w-[1400px] w-full h-full">
             <Calendar3D />
          </div>
        </div>
      </div>

      {/* FOOTER - Hidden on small mobile/watch */}
      <div className="hidden sm:flex flex-col w-full relative z-10 font-bold uppercase tracking-widest text-[8px] sm:text-[10px] lg:text-[11px] pb-1 sm:pb-2 pt-2 border-t-[0px]">
        <div className="flex justify-end w-full mb-2 sm:mb-4 pr-4 lg:pr-8">
          <span className="text-[20px] sm:text-[28px] lg:text-[34px] font-[900] tracking-[-0.03em]" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>2026 WORKS</span>
        </div>
        
        <div className="flex flex-row items-center w-full">
          <div className="flex space-x-1 mr-2 sm:mr-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z"/></svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z"/></svg>
          </div>

          <div className="flex-grow flex flex-row items-center justify-between whitespace-nowrap font-[800]">
            <span className="text-[9px] lg:text-[12px]">HOME PAGE</span>
            <div className="flex-grow mx-2 lg:mx-6 h-[8px]" style={{backgroundImage: 'radial-gradient(circle, black 2px, transparent 2px)', backgroundSize: '12px 10px', backgroundPosition: 'center', opacity: 0.8}}></div>
            <span className="hidden sm:inline text-[9px] lg:text-[12px]">DETAIL PAGE</span>
            <div className="hidden sm:block flex-grow mx-2 lg:mx-6 h-[8px]" style={{backgroundImage: 'radial-gradient(circle, black 2px, transparent 2px)', backgroundSize: '12px 10px', backgroundPosition: 'center', opacity: 0.8}}></div>
            <span className="text-[9px] lg:text-[12px]">POSTER</span>
            <div className="flex-grow mx-2 lg:mx-6 h-[8px]" style={{backgroundImage: 'radial-gradient(circle, black 2px, transparent 2px)', backgroundSize: '12px 10px', backgroundPosition: 'center', opacity: 0.8}}></div>
          </div>

          <div className="flex space-x-1 ml-2 sm:ml-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="black"><path d="M16 5v14l-11-7z"/></svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="black"><path d="M16 5v14l-11-7z"/></svg>
          </div>
        </div>
      </div>

      {/* WATERMARK */}
      <a 
        href="https://mbasamportfolio.site" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] sm:text-[12px] font-black uppercase tracking-widest pointer-events-auto z-50 hover:underline"
        style={{ color: '#111' }}
      >
        Build By Muhammad Basam
      </a>
    </div>
  );
};
