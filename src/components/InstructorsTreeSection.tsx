import React from 'react';
import { useApp } from '../context/AppContext';
import { Course } from '../types';

interface InstructorsTreeSectionProps {
  onSelectCourse: (course: Course) => void;
}

interface TreeInstructorNode {
  key: string;
  course: Course;
  name: string;
  specialty: string;
  image: string;
}

/**
 * Hand-sketched botanical "tkharbicha" plume-scribble frame built strictly
 * with the academy's Forest Green (#103B30 / #184E40 / #0A261E) and Brushed
 * Gold (#B99A53 / #8E7132) pen strokes — zero heavy boxy/ring CSS borders.
 */
const PlumeScribbleFrame: React.FC<{
  node: TreeInstructorNode;
  variant: 'crown' | 'left' | 'right' | 'center';
  onClick: () => void;
}> = ({ node, variant, onClick }) => {
  const isCrown = variant === 'crown';
  const imgSize = isCrown
    ? 'w-[86px] h-[86px] sm:w-[96px] sm:h-[96px]'
    : 'w-[62px] h-[62px] sm:w-[68px] sm:h-[68px]';
  const svgSize = isCrown
    ? 'w-[126px] h-[126px] sm:w-[138px] sm:h-[138px]'
    : 'w-[94px] h-[94px] sm:w-[102px] sm:h-[102px]';

  // Subtle mirror/rotation variety so no two instructors look stamped identically
  const sketchTransform =
    variant === 'right'
      ? 'rotate(12deg) scaleX(-1)'
      : variant === 'left'
        ? 'rotate(-10deg)'
        : variant === 'center'
          ? 'rotate(4deg)'
          : 'rotate(0deg)';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col items-center text-center focus:outline-none cursor-pointer"
    >
      <div className={`relative flex items-center justify-center ${svgSize}`}>
        {/* Delicate Multi-Loop Scribbled Ink & Feathered Plume Wreath SVG */}
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          style={{ transform: sketchTransform }}
          className="pointer-events-none absolute inset-0 w-full h-full z-20 overflow-visible transition-transform duration-500 group-hover:scale-[1.06]"
        >
          {/* Pass 1: Loose hand-drawn Forest Green scribble loops (tkharbicha) */}
          <path
            d="M 60 13 C 89 10, 108 33, 107 60 C 106 88, 86 109, 58 107 C 31 106, 11 85, 13 58 C 15 31, 35 12, 66 15 C 93 18, 109 41, 103 68"
            stroke="#103B30"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Pass 2: Offset sketchy double-pass green ink loop */}
          <path
            d="M 55 15 C 28 17, 11 39, 15 66 C 18 93, 41 110, 69 104 C 95 99, 110 75, 104 49 C 98 25, 76 9, 48 16"
            stroke="#184E40"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Pass 3: Flowing Brushed Gold ink swirl weaving through */}
          <path
            d="M 64 11 C 92 15, 112 37, 109 64 C 106 90, 84 111, 56 109 C 30 107, 9 87, 11 60 C 13 33, 34 10, 61 12"
            stroke="#B99A53"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeOpacity="0.92"
          />
          {/* Pass 4: Whisper-thin trailing gold curlicue loop */}
          <path
            d="M 42 18 C 22 28, 14 52, 20 74 C 26 95, 48 108, 74 103"
            stroke="#8E7132"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeDasharray="16 6 28 5"
          />

          {/* Feathered Plume / Botanical Wisps radiating playfully around the frame */}
          {/* Top-Left plume sprig */}
          <path
            d="M 28 24 C 19 16, 11 10, 7 4 M 22 19 C 17 14, 15 11, 14 6 M 22 19 C 16 17, 12 16, 8 15 M 16 13 C 12 10, 11 7, 11 3 M 16 13 C 11 12, 7 12, 4 11"
            stroke="#103B30"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M 25 22 C 21 15, 17 9, 13 5"
            stroke="#B99A53"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Top-Right feather plume */}
          <path
            d="M 92 24 C 101 15, 109 10, 114 5 M 98 18 C 103 13, 105 10, 106 5 M 98 18 C 104 16, 108 15, 112 14 M 104 12 C 109 9, 111 7, 112 3 M 104 12 C 109 11, 113 11, 116 10"
            stroke="#B99A53"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M 95 21 C 99 15, 104 10, 109 6"
            stroke="#103B30"
            strokeWidth="0.95"
            strokeLinecap="round"
          />

          {/* Bottom-Left wispy plume tendril */}
          <path
            d="M 22 92 C 14 98, 9 105, 6 112 M 16 97 C 12 97, 8 98, 5 100 M 16 97 C 16 102, 16 106, 15 110 M 11 103 C 7 104, 5 106, 3 108"
            stroke="#184E40"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          {/* Bottom-Right curling ink flourish + tiny plume barbs */}
          <path
            d="M 98 92 C 106 99, 111 106, 113 113 M 104 98 C 108 98, 111 99, 115 101 M 104 98 C 104 103, 104 107, 105 111"
            stroke="#B99A53"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          {/* Crown-only top feathered laurel flourish for Chef Benzaza */}
          {isCrown && (
            <g>
              <path
                d="M 60 12 C 58 6, 59 2, 60 -3 M 60 7 C 55 4, 52 2, 49 1 M 60 7 C 65 4, 68 2, 71 1 M 60 3 C 56 0, 54 -1, 52 -2 M 60 3 C 64 0, 66 -1, 68 -2"
                stroke="#B99A53"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M 46 14 C 39 7, 31 3, 24 2 M 38 8 C 34 4, 32 1, 31 -2 M 38 8 C 32 7, 29 7, 25 8"
                stroke="#103B30"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M 74 14 C 81 7, 89 3, 96 2 M 82 8 C 86 4, 88 1, 89 -2 M 82 8 C 88 7, 91 7, 95 8"
                stroke="#103B30"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>

        {/* Clean Portrait nestled inside the scribbled plume wreath */}
        <div
          className={`relative z-10 ${imgSize} rounded-full overflow-hidden bg-[#103B30] shadow-[0_8px_18px_-8px_rgba(10,38,30,0.42)]`}
        >
          <img
            src={node.image}
            alt={node.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.08]"
          />
        </div>
      </div>

      {/* Minimal Name Tag */}
      <div
        className={`relative z-20 -mt-1.5 max-w-[132px] px-2.5 py-0.5 border transition-colors ${
          isCrown
            ? 'bg-[#103B30] text-[#F6F4ED] border-[#B99A53]'
            : 'bg-[#FFFFFF] text-[#103B30] border-[#103B30]/22 group-hover:border-[#B99A53]'
        }`}
      >
        <p
          className={`font-display font-medium leading-tight whitespace-nowrap ${
            isCrown ? 'text-[13px] text-[#F6F4ED]' : 'text-[11.5px] text-[#103B30]'
          }`}
        >
          {node.name}
        </p>
        <p
          className={`text-[8.5px] font-semibold uppercase tracking-[0.06em] truncate ${
            isCrown ? 'text-[#B99A53]' : 'text-[#8E7132]'
          }`}
        >
          {node.specialty}
        </p>
      </div>
    </button>
  );
};

/**
 * Compact Fondation & Vision + Hand-Sketched Plume/Tkharbicha Heritage Tree:
 * Keeps all Fondation & Vision text alongside a compact, airy hand-sketched
 * tree crowning Chef Benzaza using strictly Forest Green, Gold & Cream/White.
 */
export const InstructorsTreeSection: React.FC<InstructorsTreeSectionProps> = ({
  onSelectCourse,
}) => {
  const { courses, t, language } = useApp();

  const benzazaCourse =
    courses.find((c) => c.instructor.name.toLowerCase().includes('benzaza')) || courses[0];

  if (!benzazaCourse) return null;

  const toNode = (course: Course, overrideSpecialty?: string): TreeInstructorNode => ({
    key: course.id,
    course,
    name: course.instructor.name,
    specialty: overrideSpecialty || (course.title[language] || course.title.fr),
    image: course.image,
  });

  const crownNode = toNode(
    benzazaCourse,
    language === 'ar' ? 'الشيف المؤسس' : 'Chef Fondateur'
  );

  const branchCourses: Course[] = [];
  const seen = new Set<string>([benzazaCourse.instructor.name.toLowerCase()]);
  for (const c of courses) {
    const key = c.instructor.name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      branchCourses.push(c);
    }
  }

  const upperLeft = branchCourses[0] ? toNode(branchCourses[0]) : undefined;
  const upperRight = branchCourses[1] ? toNode(branchCourses[1]) : undefined;
  const lowerLeft = branchCourses[2] ? toNode(branchCourses[2]) : undefined;
  const lowerCenter = branchCourses[3] ? toNode(branchCourses[3]) : undefined;
  const lowerRight = branchCourses[4] ? toNode(branchCourses[4]) : undefined;

  return (
    <section className="pt-14 sm:pt-20 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden">
          {/* Forest Green Backdrop Behind Text Column */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-0 rtl:left-auto rtl:right-0 w-[56%] bg-[#103B30]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
            {/* LEFT COLUMN: Complete Fondation & Vision Editorial Writing */}
            <div className="lg:col-span-6 bg-[#103B30] text-[#F6F4ED] p-8 sm:p-11 lg:p-12 lg:pr-14 rtl:lg:pr-12 rtl:lg:pl-14 space-y-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99A53] block">
                {language === 'ar' ? 'التأسيس والرؤية' : 'Fondation & Vision'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#F6F4ED] font-display leading-tight">
                {t('aboutHistoryTitle')}
              </h2>
              <p className="text-sm text-[#F6F4ED]/82 leading-relaxed">
                {t('aboutHistoryDesc')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#F6F4ED]/15">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B99A53] block">
                    {t('aboutMissionTitle')}
                  </span>
                  <p className="text-xs text-[#F6F4ED]/78 leading-relaxed">
                    {t('aboutMissionDesc')}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B99A53] block">
                    {t('aboutVisionTitle')}
                  </span>
                  <p className="text-xs text-[#F6F4ED]/78 leading-relaxed">
                    {t('aboutVisionDesc')}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Compact Hand-Sketched Plume/Tkharbicha Tree (App Colors Only) */}
            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#103B30]/14 shadow-sm p-5 sm:p-6 lg:my-6">
              <div className="text-center mb-2">
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8E7132]">
                  <span className="w-4 h-px bg-[#B99A53]" aria-hidden="true" />
                  <span>{language === 'ar' ? 'شجرة الأساتذة' : 'Arbre des Formateurs'}</span>
                  <span className="w-4 h-px bg-[#B99A53]" aria-hidden="true" />
                </span>
              </div>

              <div className="relative max-w-[490px] mx-auto pt-2 pb-2">
                {/* Hand-Sketched Multi-Stroke Ink Trunk, Branches, Roots & Plumes */}
                <svg
                  viewBox="0 0 500 430"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 w-full h-full z-0"
                >
                  {/* Soft Whisper Halo */}
                  <ellipse cx="250" cy="185" rx="220" ry="150" fill="#F6F4ED" fillOpacity="0.65" />

                  {/* Sketchy Ink Trunk — layered fine hand-drawn strokes */}
                  <path
                    d="M 244 402 C 242 335, 245 270, 246 210 C 247 160, 245 112, 248 76"
                    stroke="#103B30"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 256 402 C 259 335, 255 272, 254 212 C 253 160, 255 112, 252 76"
                    stroke="#103B30"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 250 398 C 248 320, 252 245, 249 175 C 248 135, 251 102, 250 74"
                    stroke="#B99A53"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 240 404 C 247 355, 243 295, 251 240 C 256 200, 246 150, 253 108"
                    stroke="#184E40"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeOpacity="0.8"
                  />

                  {/* Wispy Hand-Sketched Roots */}
                  <path
                    d="M 244 398 C 222 406, 198 415, 168 421 M 248 400 C 231 411, 214 419, 196 424 M 239 401 C 216 404, 196 408, 178 413"
                    stroke="#103B30"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 256 398 C 278 406, 302 415, 332 421 M 252 400 C 269 411, 286 419, 304 424 M 261 401 C 284 404, 304 408, 322 413"
                    stroke="#103B30"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 245 403 C 224 412, 200 417, 178 422 M 255 403 C 276 412, 300 417, 322 422"
                    stroke="#B99A53"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                  />

                  {/* Upper Sketchy Branches (left & right) */}
                  <path
                    d="M 246 172 C 214 156, 174 152, 126 168 M 246 176 C 212 162, 172 158, 130 173"
                    stroke="#103B30"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 245 170 C 218 152, 180 148, 136 162"
                    stroke="#B99A53"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 254 172 C 286 156, 326 152, 374 168 M 254 176 C 288 162, 328 158, 370 173"
                    stroke="#103B30"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 255 170 C 282 152, 320 148, 364 162"
                    stroke="#B99A53"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                  />

                  {/* Lower Sweeping Sketchy Branches (left & right) */}
                  <path
                    d="M 245 284 C 198 262, 144 260, 86 288 M 245 289 C 196 268, 142 268, 90 293"
                    stroke="#103B30"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 244 281 C 202 256, 150 255, 96 282"
                    stroke="#B99A53"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 255 284 C 302 262, 356 260, 414 288 M 255 289 C 304 268, 358 268, 410 293"
                    stroke="#103B30"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 256 281 C 298 256, 350 255, 404 282"
                    stroke="#B99A53"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />

                  {/* Delicate Sketchy Feather-Plume Sprigs along branches */}
                  {[
                    { x: 186, y: 150, r: -30, c: '#103B30' },
                    { x: 314, y: 150, r: 30, c: '#103B30' },
                    { x: 162, y: 266, r: -34, c: '#184E40' },
                    { x: 338, y: 266, r: 34, c: '#184E40' },
                    { x: 240, y: 122, r: -46, c: '#B99A53' },
                    { x: 260, y: 122, r: 46, c: '#B99A53' },
                    { x: 240, y: 224, r: -48, c: '#B99A53' },
                    { x: 260, y: 224, r: 48, c: '#B99A53' },
                    { x: 241, y: 342, r: -52, c: '#184E40' },
                    { x: 259, y: 342, r: 52, c: '#184E40' },
                  ].map((s, i) => (
                    <g key={i} transform={`translate(${s.x}, ${s.y}) rotate(${s.r})`}>
                      <path
                        d="M 0 0 C -2 -8, -1 -16, 0 -24 M 0 -6 L -6 -11 M 0 -6 L 6 -11 M 0 -13 L -7 -18 M 0 -13 L 7 -18 M 0 -19 L -4 -23 M 0 -19 L 4 -23"
                        stroke={s.c}
                        strokeWidth="1.05"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}
                </svg>

                {/* Compact 3-Tier Portrait Nodes */}
                <div className="relative z-10 flex flex-col items-center">
                  {/* Crown: Chef Benzaza */}
                  <div className="flex justify-center">
                    <PlumeScribbleFrame
                      node={crownNode}
                      variant="crown"
                      onClick={() => onSelectCourse(crownNode.course)}
                    />
                  </div>

                  {/* Upper Branches */}
                  <div className="w-full max-w-[395px] flex items-start justify-between px-1 -mt-2">
                    {upperLeft && (
                      <PlumeScribbleFrame
                        node={upperLeft}
                        variant="left"
                        onClick={() => onSelectCourse(upperLeft.course)}
                      />
                    )}
                    {upperRight && (
                      <PlumeScribbleFrame
                        node={upperRight}
                        variant="right"
                        onClick={() => onSelectCourse(upperRight.course)}
                      />
                    )}
                  </div>

                  {/* Lower Canopy Branches */}
                  <div className="w-full flex items-start justify-between mt-1">
                    <div className="pt-1">
                      {lowerLeft && (
                        <PlumeScribbleFrame
                          node={lowerLeft}
                          variant="left"
                          onClick={() => onSelectCourse(lowerLeft.course)}
                        />
                      )}
                    </div>
                    <div className="pt-5">
                      {lowerCenter && (
                        <PlumeScribbleFrame
                          node={lowerCenter}
                          variant="center"
                          onClick={() => onSelectCourse(lowerCenter.course)}
                        />
                      )}
                    </div>
                    <div className="pt-1">
                      {lowerRight && (
                        <PlumeScribbleFrame
                          node={lowerRight}
                          variant="right"
                          onClick={() => onSelectCourse(lowerRight.course)}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center text-[10.5px] text-[#525E58] mt-1">
                {language === 'ar'
                  ? 'اضغط على أي أستاذ للانتقال إلى دورته'
                  : 'Cliquez sur un formateur pour découvrir sa formation'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
