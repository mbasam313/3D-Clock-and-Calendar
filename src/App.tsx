/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar3D } from './components/Calendar3D';

export default function App() {
  return (
    <div className="w-full h-screen overflow-hidden relative flex items-center justify-center bg-[#f4f5f7]">
      {/* 3D Calendar Container */}
      <div className="w-full h-full relative z-10">
        <Calendar3D />
      </div>

      {/* WATERMARK */}
      <a 
        href="https://mbasamportfolio.site" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[12px] font-black uppercase tracking-widest pointer-events-auto z-50 hover:underline transition-all"
        style={{ color: '#111', opacity: 0.8 }}
      >
        Build By Muhammad Basam
      </a>
    </div>
  );
}
