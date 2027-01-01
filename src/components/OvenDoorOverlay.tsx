import React from 'react';
import { useApp } from '../context/AppContext';

interface OvenDoorSweepProps {
  /** Solid closed door mode for initial card reveals with no previous portrait */
  solidTrail?: boolean;
}

/**
 * Heavy brushed-steel & gold culinary oven ("four") door transition:
 * shows internal cavity rack rails & warm amber heat glow behind a
 * solid-headed, glass-windowed, bottom-hinged oven door with a thick
 * cylindrical gold handle. Slows into a weighted open -> swap -> close cycle.
 */
export const OvenDoorSweep: React.FC<OvenDoorSweepProps> = ({
  solidTrail = false,
}) => {
  const { language } = useApp();
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="wave-transition-layer pointer-events-none absolute inset-0 overflow-hidden z-30"
    >
      {/* Open Oven Interior Details: warm amber heat glow, side rack rails & bottom grate */}
      <div
        className={`absolute inset-0 z-[1] ${
          solidTrail ? 'opacity-0' : 'animate-oven-heat-glow'
        }`}
      >
        {/* Warm golden-amber oven cavity glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(232, 168, 76, 0.22) 0%, rgba(185, 154, 83, 0.14) 52%, rgba(10, 38, 30, 0.72) 100%)',
          }}
        />
        {/* Subtle top broiler heat glow bar */}
        <div className="absolute top-2.5 inset-x-10 h-1 rounded-full bg-gradient-to-r from-transparent via-[#E8A84C]/75 to-transparent blur-[2px]" />

        {/* Left & right enameled oven rack guide rails */}
        <div className="hidden sm:flex absolute left-2.5 inset-y-8 w-1.5 flex-col justify-between py-2 opacity-65">
          <span className="h-0.5 w-full bg-[#B99A53]" />
          <span className="h-0.5 w-full bg-[#B99A53]" />
          <span className="h-0.5 w-full bg-[#B99A53]" />
        </div>
        <div className="hidden sm:flex absolute right-2.5 inset-y-8 w-1.5 flex-col justify-between py-2 opacity-65">
          <span className="h-0.5 w-full bg-[#B99A53]" />
          <span className="h-0.5 w-full bg-[#B99A53]" />
          <span className="h-0.5 w-full bg-[#B99A53]" />
        </div>

        {/* Lower wire rack shelf line */}
        <div className="absolute bottom-3 inset-x-5 h-[2px] bg-gradient-to-r from-[#B99A53]/25 via-[#F6F4ED]/65 to-[#B99A53]/25 shadow-[0_2px_6px_rgba(10,38,30,0.6)]" />
      </div>

      {/* 3D Perspective Stage for the Bottom-Hinged Oven Door */}
      <div className="absolute inset-0 z-[2] [perspective:1300px]">
        <div
          className={`absolute inset-0 origin-bottom [transform-style:preserve-3d] rounded-[14px] border-x-[10px] sm:border-x-[14px] border-b-[12px] sm:border-b-[16px] border-t-[4px] border-[#103B30] ring-1 ring-[#B99A53]/85 shadow-[0_28px_50px_rgba(10,38,30,0.75)] overflow-hidden flex flex-col ${
            solidTrail ? 'animate-oven-door-open-reveal' : 'animate-oven-door-cycle'
          }`}
        >
          {/* Solid Brushed Steel Upper Door Header housing the Gold Handle */}
          <div className="relative h-12 sm:h-14 shrink-0 bg-gradient-to-b from-[#175041] via-[#103B30] to-[#0C2E25] border-b-2 border-[#B99A53]/75 px-8 sm:px-12 flex flex-col justify-center shadow-[0_4px_12px_rgba(10,38,30,0.45)]">
            {/* Subtle top metallic door bevel highlight */}
            <div className="absolute top-0 inset-x-0 h-px bg-[#F6F4ED]/30" />

            {/* Stanchion brackets + thick cylindrical brushed-gold handle */}
            <div className="relative flex flex-col items-stretch">
              <div className="flex justify-between px-4 sm:px-6 -mb-0.5">
                <span className="w-3.5 sm:w-4 h-2 rounded-t-sm bg-gradient-to-r from-[#7F6429] via-[#D9BE79] to-[#7F6429] border-x border-t border-[#F6F4ED]/35" />
                <span className="w-3.5 sm:w-4 h-2 rounded-t-sm bg-gradient-to-r from-[#7F6429] via-[#D9BE79] to-[#7F6429] border-x border-t border-[#F6F4ED]/35" />
              </div>
              <div className="h-3 sm:h-3.5 rounded-full bg-gradient-to-b from-[#F5E8C0] via-[#B99A53] to-[#6E531F] border border-[#F6F4ED]/45 shadow-[0_5px_12px_rgba(10,38,30,0.72)]" />
            </div>
          </div>

          {/* Tempered Oven Glass Viewing Window */}
          <div
            className={`relative flex-1 overflow-hidden border-[3px] border-[#0A261E] ring-1 ring-inset ring-[#B99A53]/65 ${
              solidTrail
                ? 'bg-gradient-to-b from-[#103B30] via-[#0D3127] to-[#09221B]'
                : 'bg-gradient-to-br from-[#F6F4ED]/14 via-transparent to-[#0A261E]/24'
            }`}
          >
            {/* Inner subtle dark glass frit & gold pinstripe border */}
            <div className="absolute inset-1.5 rounded-[4px] border border-[#B99A53]/35" />

            {/* Diagonal tempered glass specular reflection bands */}
            <div className="absolute -inset-y-12 left-[14%] w-[16%] -skew-x-12 bg-gradient-to-r from-transparent via-[#F6F4ED]/18 to-transparent" />
            <div className="absolute -inset-y-12 left-[34%] w-[6%] -skew-x-12 bg-gradient-to-r from-transparent via-[#F6F4ED]/10 to-transparent" />

            {/* Solid mode emblem inside closed door */}
            {solidTrail && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6">
                <span className="w-8 h-px bg-[#B99A53]/75" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B99A53]">
                  {language === 'ar' ? 'ورشة الطهي' : 'Atelier Culinaire'}
                </span>
                <span className="w-8 h-px bg-[#B99A53]/75" />
              </div>
            )}
          </div>

          {/* Bottom Dual Gold Hinge Knuckles */}
          <div className="pointer-events-none absolute -bottom-1 inset-x-7 sm:inset-x-11 flex justify-between">
            <span className="w-8 sm:w-10 h-2 rounded-t-sm bg-gradient-to-b from-[#EFE2B8] to-[#8E7132] border-t border-[#F6F4ED]/40 shadow-sm" />
            <span className="w-8 sm:w-10 h-2 rounded-t-sm bg-gradient-to-b from-[#EFE2B8] to-[#8E7132] border-t border-[#F6F4ED]/40 shadow-sm" />
          </div>
        </div>
      </div>
    </div>
  );
};
